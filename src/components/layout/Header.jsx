import { Link } from 'react-router-dom';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { useI18n } from '@/lib/i18n-context';
import { SECTIONS, useSectionNav } from '@/lib/use-section-nav';

export default function Header() {
  const { t } = useI18n();
  const { active, onHome, handleSectionClick } = useSectionNav();

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl backdrop-saturate-[1.8]">
      <div className="page flex h-14 items-center justify-between gap-6">
        <Link
          to="/"
          aria-label={t.nav.home}
          onClick={(e) => {
            if (!onHome) return;
            e.preventDefault();
            window.scrollTo({ top: 0 });
            window.history.replaceState(null, '', '/');
          }}
          className="inline-flex min-h-11 items-center whitespace-nowrap font-semibold tracking-[-0.01em]"
        >
          Rafael Menezes
        </Link>

        <nav aria-label={t.nav.label} className="hidden md:block">
          <ul className="flex gap-7 text-[15px]">
            {SECTIONS.map((id) => (
              <li key={id}>
                <Link
                  to={`/#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={(e) => handleSectionClick(e, id)}
                  className={`inline-flex min-h-11 items-center transition-colors duration-200 hover:text-text ${
                    active === id ? 'font-medium text-text' : 'text-muted'
                  }`}
                >
                  {t.nav[id]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
