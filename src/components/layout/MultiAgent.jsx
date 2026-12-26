import { motion } from 'framer-motion';
import { BookOpenCheck, ClipboardCheck, Code2, Search, Send, UserCheck, Users } from 'lucide-react';
import { useI18n } from '../../lib/i18n-context';
import SectionHeading from '../ui/section-heading';

// Ícones mapeados pelo id (ficam fora do dicionário de tradução)
const ICONS = {
  supervisor: Users,
  developer: Code2,
  qa: ClipboardCheck,
  searcher: Search,
  messenger: Send,
  docs: BookOpenCheck,
  approval: UserCheck,
};

const EASE = [0.22, 1, 0.36, 1];

const MultiAgent = () => {
  const { t } = useI18n();
  const m = t.multiAgent;

  return (
    <section id="multi-agent" className="border-t border-line bg-subtle/60 px-4 py-20 sm:px-6 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: EASE }}
        className="container mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
      >
        <div>
          <SectionHeading eyebrow={m.eyebrow} title={m.title} align="left" size="md" />
          <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{m.description}</p>

          <h3 className="mt-10 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted">{m.rulesTitle}</h3>
          <ul className="mt-4 space-y-5">
            {m.rules.map(({ id, title, description }) => {
              const Icon = ICONS[id];
              return (
                <li key={id} className="flex gap-3">
                  <Icon size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                  <div>
                    <p className="font-semibold text-text">{title}</p>
                    <p className="mt-1 text-muted">{description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted">{m.rolesTitle}</h3>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-surface shadow-soft">
            {m.roles.map(({ id, name, tag, description }) => {
              const Icon = ICONS[id];
              return (
                <li key={id} className="flex gap-4 p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-semibold text-text">{name}</h4>
                      {tag && <span className="rounded-md bg-subtle px-2 py-0.5 font-mono text-[12px] text-text">{tag}</span>}
                    </div>
                    <p className="mt-1 text-muted">{description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </motion.div>
    </section>
  );
};

export default MultiAgent;
