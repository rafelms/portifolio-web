import { motion } from 'framer-motion';
import { BrainCircuit, Database, LayoutTemplate, Server, ShieldCheck, Workflow } from 'lucide-react';
import { useI18n } from '../../lib/i18n-context';
import SectionHeading from '../ui/section-heading';

// Ícones mapeados pelo id do grupo (ficam fora do dicionário de tradução)
const ICONS = {
  backend: Server,
  data: Database,
  cicd: Workflow,
  security: ShieldCheck,
  ai: BrainCircuit,
  frontend: LayoutTemplate,
};

const EASE = [0.22, 1, 0.36, 1];

const About = () => {
  const { t } = useI18n();
  const a = t.about;

  return (
    <section id="about" className="px-4 py-20 sm:px-6 lg:py-28">
      <div className="container mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="lg:sticky lg:top-24 lg:self-start"
        >
          <SectionHeading eyebrow={a.eyebrow} title={a.title} align="left" size="md" />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            {a.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {a.facts.map((fact) => (
              <li key={fact} className="rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs text-text">
                {fact}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Competências */}
        <div>
          <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted">{a.skillsTitle}</h3>
          <ul className="grid gap-4 sm:grid-cols-2">
            {a.skills.map((group, i) => {
              const Icon = ICONS[group.id] ?? Server;
              return (
                <motion.li
                  key={group.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: (i % 2) * 0.06, ease: EASE }}
                  className="group rounded-2xl border border-line bg-surface p-5 shadow-soft transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h4 className="font-semibold text-text">{group.title}</h4>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="rounded-md bg-subtle px-2 py-1 font-mono text-[12px] text-text">
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
