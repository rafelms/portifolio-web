import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ContainerScroll } from '../ui/container-scroll-animation';
import { useI18n } from '../../lib/i18n-context';

const FEATURED = {
  slug: 'commit-engenharia',
  image: '/assets/projects/commit-engenharia/Commit1.png',
};

// Transição "deslizante" entre a trajetória e o carrossel de projetos
const ScrollShowcase = () => {
  const { t } = useI18n();
  const s = t.scrollShowcase;

  return (
    <div className="overflow-hidden bg-background">
      <ContainerScroll
        titleComponent={
          <>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">{s.eyebrow}</p>
            <h2 className="mb-16 mt-4 text-2xl font-semibold tracking-tight text-text sm:text-4xl md:mb-24">
              {s.titleTop}
              <span className="mt-2 block text-balance text-4xl font-bold leading-[1.05] sm:text-6xl md:text-7xl">
                {s.titleBottom}
              </span>
            </h2>
          </>
        }
      >
        <Link
          to={`/projetos/${FEATURED.slug}`}
          className="group relative block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
        >
          {/* Altura de 113% esconde a faixa clara que existe na base do print */}
          <img
            src={FEATURED.image}
            alt={s.imageAlt}
            loading="lazy"
            draggable={false}
            className="h-[113%] w-full object-cover object-left-top"
          />
          <span className="absolute bottom-3 left-3 right-3 inline-flex items-center justify-between gap-3 rounded-xl bg-surface/90 px-4 py-2.5 font-mono text-xs text-text shadow-soft backdrop-blur sm:bottom-5 sm:left-5 sm:right-auto">
            <span className="truncate">{s.caption}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </Link>
      </ContainerScroll>
    </div>
  );
};

export default ScrollShowcase;
