import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react"
import { Link } from "react-router-dom"
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  type MotionValue,
  type Variants,
} from "framer-motion"
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"
import clsx from "clsx"

interface FeatureCarouselItem {
  id: string
  /** Rótulo curto usado na navegação (ex.: título do projeto) */
  name: string
  /** Linha curta acima do título: categoria e situação */
  kicker: string
  title: string
  description: string
  href: string
  /** Primeira imagem é a principal; a segunda (opcional) entra sobreposta */
  images: string[]
  tags: string[]
}

interface FeatureCarouselLabels {
  cta: string
  previous: string
  next: string
  pause: string
  play: string
  navigation: string
}

interface FeatureCarouselProps {
  items: FeatureCarouselItem[]
  labels: FeatureCarouselLabels
  className?: string
}

const EASE = [0.32, 0.72, 0, 1] as const
const SPRING = { type: "spring", stiffness: 300, damping: 30, mass: 0.6 } as const
const SWIPE_THRESHOLD = 50
const SLIDE_MS = 6000

// Composições alternadas para dar ritmo visual entre os slides
const LAYOUTS = [
  { main: "left-0 top-0 w-[84%]", second: "right-0 bottom-0 w-[50%]", from: -24 },
  { main: "right-0 top-0 w-[84%]", second: "left-0 bottom-0 w-[50%]", from: 24 },
] as const

const textVariants: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.05 * i, duration: 0.35, ease: EASE },
  }),
}

/**
 * Ciclo automático baseado em progresso (0→1). Pausa sem perder o tempo
 * decorrido, o que mantém a barra de progresso fluida.
 */
function useAutoCycle(total: number, paused: boolean) {
  const [current, setCurrent] = useState(0)
  const progress = useMotionValue(0)

  const goTo = useCallback(
    (index: number) => {
      progress.set(0)
      setCurrent(((index % total) + total) % total)
    },
    [progress, total]
  )

  // O delta do framer-motion é limitado a 40ms/frame; medimos o tempo real
  // (com teto) para o ciclo não atrasar em telas com FPS baixo.
  const lastTime = useRef<number | null>(null)
  useAnimationFrame((time) => {
    const delta = lastTime.current === null ? 0 : Math.min(time - lastTime.current, 1000)
    lastTime.current = time
    if (paused || total < 2) return
    const next = progress.get() + delta / SLIDE_MS
    if (next >= 1) {
      progress.set(0)
      setCurrent((prev) => (prev + 1) % total)
    } else {
      progress.set(next)
    }
  })

  return { current, goTo, progress }
}

// A div externa posiciona e reage ao hover (transform do Tailwind);
// a imagem interna recebe o transform da animação do framer-motion.
function StageImage({ src, alt, className, fromX, overlay = false }: {
  src: string
  alt: string
  className: string
  fromX: number
  /** Imagem menor, sobreposta à principal */
  overlay?: boolean
}) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <div className={clsx("absolute transition-transform duration-500 ease-out", className)}>
      <motion.img
        src={src}
        alt={alt}
        draggable={false}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        initial={{ opacity: 0, x: fromX, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ ...SPRING, delay: overlay ? 0.08 : 0 }}
        className={clsx(
          "aspect-[16/10] w-full select-none object-cover object-top",
          overlay
            ? "rounded-xl shadow-[0_0_0_5px_rgb(var(--card)),0_20px_40px_-16px_rgba(0,0,0,0.35)]"
            : "rounded-2xl shadow-[0_0_0_1px_var(--hairline),0_20px_40px_-20px_rgba(0,0,0,0.3)]"
        )}
      />
    </div>
  )
}

function StepsNav({ items, current, progress, onChange }: {
  items: FeatureCarouselItem[]
  current: number
  progress: MotionValue<number>
  onChange: (index: number) => void
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const track = useRef<HTMLOListElement>(null)

  // Mantém o projeto atual visível no trilho, sem mexer na rolagem da página
  useEffect(() => {
    const button = refs.current[current]
    const list = track.current
    if (!button || !list) return
    list.scrollTo({ left: button.offsetLeft - (list.clientWidth - button.offsetWidth) / 2, behavior: "smooth" })
  }, [current])

  function handleKeyDown(e: KeyboardEvent<HTMLOListElement>) {
    const keys: Record<string, number> = {
      ArrowRight: current + 1,
      ArrowLeft: current - 1,
      Home: 0,
      End: items.length - 1,
    }
    if (!(e.key in keys)) return
    e.preventDefault()
    const index = (keys[e.key] + items.length) % items.length
    onChange(index)
    refs.current[index]?.focus()
  }

  return (
    <ol
      ref={track}
      onKeyDown={handleKeyDown}
      className="relative flex min-w-0 max-w-full overflow-x-auto rounded-full bg-fill p-1 [scrollbar-width:none]"
    >
      {items.map((item, index) => {
        const isCurrent = current === index
        return (
          <li key={item.id}>
            <button
              ref={(el) => { refs.current[index] = el }}
              type="button"
              tabIndex={isCurrent ? 0 : -1}
              aria-current={isCurrent ? "true" : undefined}
              onClick={() => onChange(index)}
              className="segment relative overflow-hidden px-3.5 focus-visible:-outline-offset-2"
            >
              {item.name}
              {isCurrent && (
                <motion.span
                  aria-hidden
                  className="absolute inset-x-4 bottom-1.5 h-0.5 origin-left rounded-full bg-button"
                  style={{ scaleX: progress }}
                />
              )}
            </button>
          </li>
        )
      })}
    </ol>
  )
}

export function FeatureCarousel({ items, labels, className }: FeatureCarouselProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const inView = useInView(rootRef, { amount: 0.35 })
  const prefersReducedMotion = useReducedMotion()

  const [userPaused, setUserPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const paused = userPaused || hovered || focused || !inView || !!prefersReducedMotion

  const { current, goTo, progress } = useAutoCycle(items.length, paused)
  const item = items[current]
  const layout = LAYOUTS[current % LAYOUTS.length]

  // Swipe horizontal no mobile; bloqueia o clique do link se houve arraste
  const swipeStart = useRef<number | null>(null)
  const swiped = useRef(false)
  function handlePointerDown(e: PointerEvent) {
    swipeStart.current = e.clientX
    swiped.current = false
  }
  function handlePointerUp(e: PointerEvent) {
    if (swipeStart.current === null) return
    const dx = e.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(dx) > SWIPE_THRESHOLD) {
      swiped.current = true
      goTo(current + (dx < 0 ? 1 : -1))
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={rootRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={labels.navigation}
        className={clsx("flex flex-col gap-5", className)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false)
        }}
      >
        <Link
          to={item.href}
          aria-label={`${item.title} — ${labels.cta}`}
          onClick={(e) => {
            if (swiped.current) e.preventDefault()
          }}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { swipeStart.current = null }}
          draggable={false}
          className="group block touch-pan-y overflow-hidden rounded-[32px] bg-card"
        >
          <div
            aria-live={paused ? "polite" : "off"}
            className="grid gap-8 p-6 sm:p-8 md:min-h-[520px] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center md:gap-12 md:p-12"
          >
            {/* Texto */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={item.id}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
              >
                <motion.p custom={0} variants={textVariants} className="text-[15px] font-medium text-muted">
                  {item.kicker}
                </motion.p>
                <motion.h3
                  custom={1}
                  variants={textVariants}
                  className="mt-2 text-balance text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[40px]"
                >
                  {item.title}
                </motion.h3>
                <motion.p custom={2} variants={textVariants} className="mt-3.5 text-muted">
                  {item.description}
                </motion.p>
                <motion.p custom={3} variants={textVariants} className="mt-3.5 text-[15px] text-muted">
                  {item.tags.join(", ")}
                </motion.p>
                <motion.span custom={4} variants={textVariants} className="button-primary mt-6 group-hover:bg-button-hover">
                  {labels.cta}
                </motion.span>
              </motion.div>
            </AnimatePresence>

            {/* Palco das imagens — proporção fixa evita layout shift */}
            <div className="relative aspect-[16/11] w-full">
              <AnimatePresence initial={false}>
                <motion.div
                  key={item.id}
                  className="absolute inset-0"
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                >
                  <StageImage
                    src={item.images[0]}
                    alt={item.title}
                    fromX={layout.from}
                    className={clsx(
                      item.images[1] ? layout.main : "inset-x-0 top-1/2 w-full -translate-y-1/2",
                      "group-hover:scale-[1.02]"
                    )}
                  />
                  {item.images[1] && (
                    <StageImage
                      src={item.images[1]}
                      alt=""
                      overlay
                      fromX={-layout.from}
                      className={clsx(layout.second, "group-hover:-translate-y-1.5")}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Link>

        {/* Controles */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <StepsNav items={items} current={current} progress={progress} onChange={goTo} />
          <div className="ml-auto flex gap-2">
            <button type="button" className="button-icon" aria-label={labels.previous} onClick={() => goTo(current - 1)}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            {!prefersReducedMotion && (
              <button
                type="button"
                className="button-icon"
                aria-label={userPaused ? labels.play : labels.pause}
                onClick={() => setUserPaused((p) => !p)}
              >
                {userPaused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
              </button>
            )}
            <button type="button" className="button-icon" aria-label={labels.next} onClick={() => goTo(current + 1)}>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </MotionConfig>
  )
}
