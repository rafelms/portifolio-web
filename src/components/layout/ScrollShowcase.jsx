import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useI18n } from '@/lib/i18n-context';

const FEATURED = {
  slug: 'commit-engenharia',
  image: '/assets/projects/commit-engenharia/Commit1.png',
};

// Tablet em perspectiva que se endireita conforme a página desce
const ScrollShowcase = () => {
  const { t } = useI18n();
  const s = t.scrollShowcase;
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const rotateX = useTransform(scrollYProgress, [0.2, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0.2, 1], [0.94, 1]);
  const href = `/projetos/${FEATURED.slug}`;

  return (
    <div className="page">
      <h2 className="text-balance text-center text-[clamp(36px,6vw,80px)] font-semibold leading-[1.08] tracking-[-0.04em]">
        {s.titleTop} <br className="hidden sm:block" />
        {s.titleBottom}
      </h2>

      <div ref={ref} className="mx-auto mt-14 max-w-[1040px]" style={{ perspective: 1200 }}>
        <motion.div style={reduceMotion ? undefined : { rotateX, scale, transformOrigin: '50% 100%' }}>
          <Link
            to={href}
            aria-label={`${s.cta}: ${s.caption}`}
            className="block rounded-[clamp(20px,3vw,40px)] bg-device p-[clamp(8px,1.6vw,20px)] shadow-[inset_0_0_0_1px_#48484A,0_60px_80px_-40px_rgba(0,0,0,0.35)]"
          >
            <img
              src={FEATURED.image}
              alt={s.imageAlt}
              loading="lazy"
              draggable={false}
              className="aspect-[1440/796] w-full rounded-[clamp(12px,1.8vw,22px)] object-cover object-top"
            />
          </Link>
        </motion.div>
      </div>

      <p className="mt-7 flex flex-wrap items-center justify-center gap-x-2 text-muted">
        {s.caption}
        <Link to={href} className="link font-medium">
          {s.cta}
        </Link>
      </p>
    </div>
  );
};

export default ScrollShowcase;
