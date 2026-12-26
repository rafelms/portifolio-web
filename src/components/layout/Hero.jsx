import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download, MapPin } from 'lucide-react';
import { SocialLinks } from '../ui/social-links';
import { useI18n } from '../../lib/i18n-context';

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: EASE },
});

// Efeito de digitação; reinicia quando o idioma (e o texto) muda
function useTypewriter(fullText, speed = 70) {
  const reduceMotion = useReducedMotion();
  const [text, setText] = useState(reduceMotion ? fullText : '');

  useEffect(() => {
    if (reduceMotion) {
      setText(fullText);
      return;
    }
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setText(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [fullText, speed, reduceMotion]);

  return text;
}

const Hero = () => {
  const { t, locale } = useI18n();
  const fullText = t.hero.animatedText;
  const text = useTypewriter(fullText);

  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 md:pt-16 lg:pb-24 lg:pt-20">
      {/* Textura de pontos que some nas bordas */}
      <div
        aria-hidden="true"
        className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
      />

      <div className="container relative mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 lg:flex-row lg:gap-16">
        {/* Texto */}
        <div className="flex-1 space-y-7 text-center lg:text-left">
          <motion.div {...fadeUp(0)}>
            <p className="font-mono text-sm text-muted">{t.hero.greeting}</p>
            <h1 className="mt-2 text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Rafael Menezes
            </h1>
            <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent sm:text-sm">
              {t.hero.role}
            </p>
          </motion.div>

          {/* O texto completo invisível reserva a altura final (evita "pulos" quando quebra linha no mobile) */}
          <motion.p {...fadeUp(0.1)} className="grid font-mono text-base text-text sm:text-lg" aria-label={fullText}>
            <span className="invisible [grid-area:1/1]" aria-hidden="true">&gt; {fullText}_</span>
            <span className="[grid-area:1/1]" aria-hidden="true">
              <span className="text-accent">&gt;</span> {text}
              <span className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.18em] bg-accent animate-caret motion-reduce:animate-none" />
            </span>
          </motion.p>

          <motion.p
            {...fadeUp(0.2)}
            className="mx-auto max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0"
          >
            {t.hero.description}
          </motion.p>

          {/* Situação atual */}
          <motion.div
            {...fadeUp(0.28)}
            className="mx-auto flex max-w-xl items-start gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-left shadow-soft lg:mx-0"
          >
            <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
            </span>
            <p className="text-sm leading-relaxed text-text">
              <span className="mr-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                {t.hero.currentlyLabel}
              </span>
              {t.hero.currently}
            </p>
          </motion.div>

          <motion.div
            {...fadeUp(0.36)}
            className="flex flex-col items-center gap-5 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start"
          >
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={locale === 'en' ? '/assets/Resume_Rafael_Menezes_Full_Stack_Developer_EN.pdf' : '/assets/Curriculo_Rafael_Menezes_Fullstack.pdf'}
                download
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 font-semibold text-on-primary shadow-lift transition-colors duration-200 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {t.hero.downloadCv}
                <Download size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#projects"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 py-3 font-semibold text-text transition-colors duration-200 hover:border-text/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {t.hero.viewProjects}
                <ArrowDown size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </div>

            <SocialLinks
              className="flex items-center gap-2"
              linkClassName="flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-surface hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&_svg]:h-5 [&_svg]:w-5"
            />
          </motion.div>
        </div>

        {/* Foto */}
        <motion.figure
          initial={{ opacity: 0, y: 24, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="w-full max-w-[12.5rem] shrink-0 sm:max-w-xs lg:max-w-sm"
        >
          <div className="rounded-[28px] border border-line bg-surface p-2 shadow-lift transition-transform duration-500 ease-out hover:-rotate-1 hover:scale-[1.01]">
            <img
              src="/assets/rafael-foto.jpeg"
              alt="Rafael Menezes de Santana"
              width="400"
              height="500"
              className="aspect-[4/5] w-full rounded-[22px] object-cover object-[75%_25%]"
            />
          </div>
          <figcaption className="mt-4 flex items-center justify-center gap-1.5 whitespace-nowrap font-mono text-xs text-muted">
            <MapPin size={14} aria-hidden="true" className="text-accent" />
            {t.hero.location}
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
};

export default Hero;
