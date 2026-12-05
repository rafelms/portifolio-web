import { motion } from 'framer-motion';
import { useI18n } from '../../lib/i18n-context';
import SectionHeading from '../ui/section-heading';

const EASE = [0.22, 1, 0.36, 1];

function Bullets({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((text) => (
        <li key={text} className="flex gap-3 text-[15px] leading-relaxed text-muted sm:text-base">
          <span aria-hidden="true" className="mt-[0.2em] shrink-0 font-mono text-xs text-highlight">▸</span>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

function TimelineItem({ item, currentLabel, isLast }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: EASE }}
      className="relative grid gap-4 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12"
    >
      {/* Coluna da organização (fixa enquanto o conteúdo rola no desktop) */}
      <div className="pl-8 md:pl-0 md:text-right">
        <div className="md:sticky md:top-24">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">{item.kind}</p>
          <h3 className="mt-1 text-xl font-bold tracking-tight text-text">{item.org}</h3>
          <p className="mt-1 text-sm text-muted">{item.orgFull}</p>
          <p className="mt-2 font-mono text-xs uppercase text-muted">{item.period}</p>
        </div>
      </div>

      {/* Linha e ponto */}
      <span
        aria-hidden="true"
        className={`absolute left-[7px] top-2 w-px bg-line md:left-[calc(13rem+1.5rem)] ${isLast ? 'h-[calc(100%-0.5rem)]' : '-bottom-14'}`}
      />
      <span aria-hidden="true" className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center md:left-[calc(13rem+1.5rem-7px)]">
        {item.current && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-highlight/50 motion-reduce:animate-none" />
        )}
        <span className={`relative h-[11px] w-[11px] rounded-full border-2 ${item.current ? 'border-highlight bg-highlight' : 'border-line bg-surface'}`} />
      </span>

      {/* Conteúdo */}
      <div className="pl-8 md:pl-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h4 className="text-lg font-semibold text-text sm:text-xl">{item.role}</h4>
          {item.current && (
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
              {currentLabel}
            </span>
          )}
        </div>

        <div className="mt-4">
          <Bullets items={item.bullets} />
        </div>

        {item.highlight && (
          <div className="mt-6 rounded-2xl border border-line bg-surface p-5 shadow-soft">
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-accent">{item.highlight.title}</p>
            <Bullets items={item.highlight.bullets} />
          </div>
        )}

        {item.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <li key={tag} className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[12px] text-text">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.li>
  );
}

const Timeline = () => {
  const { t } = useI18n();
  const items = t.timeline.items;

  return (
    <section id="experience" className="border-t border-line bg-subtle/60 px-4 py-20 sm:px-6 lg:py-28">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-14 lg:mb-20"
        >
          <SectionHeading eyebrow={t.timeline.eyebrow} title={t.timeline.title} subtitle={t.timeline.subtitle} />
        </motion.div>

        <ol className="space-y-14">
          {items.map((item, i) => (
            <TimelineItem key={item.id} item={item} currentLabel={t.timeline.current} isLast={i === items.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Timeline;
