import { useI18n } from '@/lib/i18n-context';

const Timeline = () => {
  const { t } = useI18n();

  return (
    <section id="experience" className="page pb-20 md:pb-[120px]">
      <h2 className="title-section">{t.timeline.title}</h2>
      <ol className="mt-8 divide-y divide-line border-t border-line md:mt-12">
        {t.timeline.items.map(({ id, org, period, role, text, highlight }) => (
          <li key={id} className="grid gap-x-12 gap-y-3 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
            <div>
              <h3 className="text-[21px] font-semibold tracking-[-0.01em]">{org}</h3>
              <p className="mt-1 text-[15px] text-muted">{period}</p>
            </div>
            <div>
              <p className="text-[21px] font-medium leading-snug tracking-[-0.01em]">{role}</p>
              <p className="mt-2 max-w-[44em] text-muted">{text}</p>
              {highlight && (
                <div className="mt-5 rounded-[20px] bg-surface p-6">
                  <h4 className="font-semibold">{highlight.title}</h4>
                  <p className="mt-1.5 text-muted">{highlight.text}</p>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Timeline;
