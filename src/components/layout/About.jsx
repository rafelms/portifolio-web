import { useI18n } from '@/lib/i18n-context';
import RowList from '@/components/ui/row-list';

const About = () => {
  const { t } = useI18n();
  const a = t.about;

  return (
    <section id="about" className="bg-surface py-20 md:py-28">
      <div className="page grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div>
          <h2 className="text-balance text-[clamp(32px,3.4vw,44px)] font-semibold leading-[1.08] tracking-[-0.03em]">{a.title}</h2>
          <div className="mt-5 space-y-4 text-muted">
            {a.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div>
          <h3 className="sr-only">{a.skillsTitle}</h3>
          <RowList className="bg-white" rows={a.skills.map(({ title, items }) => ({ title, text: items.join(', ') }))} />
        </div>
      </div>
    </section>
  );
};

export default About;
