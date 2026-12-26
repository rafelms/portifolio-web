import StackObject from '@/components/ui/stack-object';
import { useI18n } from '@/lib/i18n-context';

const CV = {
  pt: '/assets/Curriculo_Rafael_Menezes_Fullstack.pdf',
  en: '/assets/Resume_Rafael_Menezes_Full_Stack_Developer_EN.pdf',
};

const Hero = () => {
  const { t, locale } = useI18n();

  return (
    <section className="page grid items-center gap-x-10 gap-y-6 pb-16 pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
      <div>
        <img
          src="/assets/rafael-foto.jpeg"
          alt="Rafael Menezes de Santana"
          width="88"
          height="88"
          className="h-[88px] w-[88px] origin-bottom-left rounded-full object-cover object-[78%_20%] transition-[transform,box-shadow] duration-500 ease-apple hover:scale-[1.35] hover:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.4)] motion-reduce:transition-none"
        />
        <h1 className="mt-6 text-[clamp(44px,5vw,72px)] font-bold leading-none tracking-[-0.045em]">Rafael Menezes</h1>
        <p className="mt-[18px] text-balance text-[clamp(21px,2vw,26px)] font-medium leading-tight tracking-[-0.02em]">
          {t.hero.role}
        </p>
        <p className="mt-3.5 max-w-[36em] text-muted">{t.hero.description}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#projects" className="button-primary">
            {t.hero.viewProjects}
          </a>
          <a href={CV[locale]} download className="button-secondary">
            {t.hero.downloadCv}
          </a>
        </div>
      </div>

      <StackObject />
    </section>
  );
};

export default Hero;
