import { useEffect, useRef, useState, type ReactNode } from "react"
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion"

/**
 * Cartão que "deita" em perspectiva e se endireita conforme a página desce.
 * Baseado no ContainerScroll da Aceternity UI, adaptado ao Vite e ao tema claro.
 */
export const ContainerScroll = ({
  titleComponent,
  children,
}: {
  titleComponent: ReactNode
  children: ReactNode
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef })
  const prefersReducedMotion = useReducedMotion()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)")
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  const rotate = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [20, 0])
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : isMobile ? [0.7, 0.9] : [1.05, 1]
  )
  const translate = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -100])

  return (
    <div
      ref={containerRef}
      className="relative flex h-[46rem] items-center justify-center p-2 md:h-[72rem] md:p-20"
    >
      <div className="relative w-full py-10 md:py-32" style={{ perspective: "1000px" }}>
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  )
}

export const Header = ({
  translate,
  titleComponent,
}: {
  translate: MotionValue<number>
  titleComponent: ReactNode
}) => (
  <motion.div style={{ translateY: translate }} className="mx-auto max-w-5xl text-center">
    {titleComponent}
  </motion.div>
)

export const Card = ({
  rotate,
  scale,
  children,
}: {
  rotate: MotionValue<number>
  scale: MotionValue<number>
  children: ReactNode
}) => (
  <motion.div
    style={{
      rotateX: rotate,
      scale,
      boxShadow:
        "0 0 #17202b14, 0 9px 20px #17202b1f, 0 37px 37px #17202b1a, 0 84px 50px #17202b0f, 0 149px 60px #17202b05, 0 233px 65px #17202b00",
    }}
    className="mx-auto -mt-12 h-[26rem] w-full max-w-5xl rounded-[30px] border-4 border-[#3A4452] bg-primary p-2 sm:h-[30rem] md:h-[40rem] md:p-6"
  >
    <div className="h-full w-full overflow-hidden rounded-2xl bg-background md:rounded-2xl">
      {children}
    </div>
  </motion.div>
)
