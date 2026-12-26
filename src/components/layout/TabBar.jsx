import { Link } from 'react-router-dom';
import { BriefcaseBusiness, LayoutGrid, Mail, UserRound } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { SECTIONS, useSectionNav } from '@/lib/use-section-nav';

const ICONS = { projects: LayoutGrid, experience: BriefcaseBusiness, about: UserRound, contact: Mail };

/** Navegação do celular; no computador os links ficam no cabeçalho. */
export default function TabBar() {
  const { t } = useI18n();
  const { active, handleSectionClick } = useSectionNav();

  return (
    <nav
      aria-label={t.nav.label}
      className="fixed inset-x-4 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 mx-auto max-w-md rounded-full bg-white/80 p-1.5 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_12px_32px_-8px_rgba(0,0,0,0.25)] backdrop-blur-xl backdrop-saturate-[1.8] md:hidden"
    >
      <ul className="grid grid-cols-4">
        {SECTIONS.map((id) => {
          const Icon = ICONS[id];
          return (
            <li key={id}>
              <Link
                to={`/#${id}`}
                aria-current={active === id ? 'true' : undefined}
                onClick={(e) => handleSectionClick(e, id)}
                className={`flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-full text-xs font-medium transition-colors duration-200 ${
                  active === id ? 'bg-fill text-accent' : 'text-muted'
                }`}
              >
                <Icon size={22} aria-hidden="true" />
                {t.nav[id]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
