import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { useReducedMotion } from 'framer-motion';
import { getProjects, shortTitle, themedImage } from '@/data/projects';
import { technologies } from '@/data/technologies';
import { useI18n } from '@/lib/i18n-context';
import { useTheme } from '@/lib/theme-context';

const BASE = 56;
const GROWTH = 40;
const GAP = 8;
const REACH = 170; // distância do cursor em que o ícone começa a crescer
const MIN_WIDTH = 1030; // cabe a dock ampliada numa linha só; abaixo disso não amplia

/** Amplia os ícones perto do cursor, como na dock do Mac. */
function useMagnify(disabled) {
  const area = useRef(null);
  const dock = useRef(null);
  const cursor = useRef(null);
  const frame = useRef(0);
  const sizes = useRef([]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function step() {
    const { left, width } = area.current.getBoundingClientRect();
    const buttons = dock.current.children;
    const middle = left + width / 2;
    let moving = false;
    for (let i = 0; i < buttons.length; i++) {
      // Centro em repouso: o alvo não foge enquanto os vizinhos crescem
      const center = middle + (i - (buttons.length - 1) / 2) * (BASE + GAP);
      const near = cursor.current === null ? 0 : Math.max(0, 1 - Math.abs(cursor.current - center) / REACH);
      const goal = BASE + GROWTH * near * near * (3 - 2 * near);
      const size = sizes.current[i] ?? BASE;
      const next = Math.abs(goal - size) < 0.1 ? goal : size + (goal - size) * 0.25;
      sizes.current[i] = next;
      if (next !== goal) moving = true;
      buttons[i].style.width = buttons[i].style.height = next === BASE ? '' : `${next}px`;
    }
    frame.current = moving ? requestAnimationFrame(step) : 0;
  }

  function moveTo(x) {
    cursor.current = x;
    if (!frame.current) frame.current = requestAnimationFrame(step);
  }

  return {
    area,
    dock,
    onPointerMove: (e) => {
      if (disabled || e.pointerType !== 'mouse' || area.current.clientWidth < MIN_WIDTH) return;
      moveTo(e.clientX);
    },
    onPointerLeave: () => moveTo(null),
  };
}

const TechDock = () => {
  const { t, locale } = useI18n();
  const { theme } = useTheme();
  const [selectedId, setSelectedId] = useState(technologies[0].id);
  const { area, dock, onPointerMove, onPointerLeave } = useMagnify(useReducedMotion());

  const projects = getProjects(locale);
  const selected = technologies.find((tech) => tech.id === selectedId);
  const total = selected.projects.length;
  const count = total === projects.length ? t.tech.all : total === 1 ? t.tech.one : t.tech.many(total);

  return (
    <section id="tech" className="page flex flex-col py-20 md:py-[120px]">
      <h2 className="title-section max-md:order-1">{t.tech.title}</h2>

      <div className="mt-8 grid items-center gap-x-16 max-md:order-3 gap-y-8 md:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]">
        <div>
          <img src={selected.icon} alt="" className={clsx('h-[72px] w-[72px] object-contain md:h-[104px] md:w-[104px]', selected.mono && 'icon-mono')} />
          <div aria-live="polite" className="lg:min-h-[190px]">
            <h3 className="mt-6 text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[40px]">{selected.name}</h3>
            <p className="mt-3 text-[19px] text-muted">{t.tech.items[selected.id]}</p>
            <p className="mt-3 text-[15px] text-muted">{count}</p>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
          {projects.map(({ slug, title }) => {
            const used = selected.projects.includes(slug);
            return (
              <li key={slug}>
                <Link to={`/projetos/${slug}`} className="block rounded-[14px]">
                  <img
                    src={themedImage(`/assets/projects/thumbs/${slug}.webp`, theme)}
                    alt=""
                    width="480"
                    height="300"
                    loading="lazy"
                    className={`aspect-[16/10] w-full rounded-[14px] object-cover object-top shadow-[0_0_0_1px_var(--hairline)] transition-[opacity,filter,transform] duration-500 ease-apple ${
                      used ? '' : 'scale-[0.94] opacity-40 grayscale'
                    }`}
                  />
                  <span className={`mt-2 block text-[15px] ${used ? 'font-semibold text-text' : 'text-muted'}`}>
                    {shortTitle(title)}
                    {used && <span className="sr-only">, {t.tech.used}</span>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* No celular a dock vem antes, para o resultado aparecer logo abaixo do toque */}
      <div
        ref={area}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="mt-8 flex items-end justify-center max-md:order-2 md:mt-6 md:min-h-[124px]"
      >
        <div
          ref={dock}
          role="group"
          aria-label={t.tech.choose}
          className="flex max-w-[324px] flex-wrap items-end justify-center gap-2 rounded-[28px] bg-fill p-3 sm:max-w-none"
        >
          {technologies.map(({ id, name, icon, mono }) => (
            <button
              key={id}
              type="button"
              title={name}
              aria-label={name}
              aria-pressed={selectedId === id}
              onClick={() => setSelectedId(id)}
              className={`grid h-[52px] w-[52px] shrink-0 place-items-center rounded-[23%] bg-tile sm:h-14 sm:w-14 ${
                selectedId === id ? 'shadow-[0_0_0_3px_rgb(var(--ring))]' : 'shadow-[0_1px_3px_rgba(0,0,0,0.12)]'
              }`}
            >
              <img src={icon} alt="" draggable={false} className={clsx('h-[62%] w-[62%] object-contain', mono && 'icon-mono')} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechDock;
