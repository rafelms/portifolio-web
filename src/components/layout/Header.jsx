import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import { useI18n } from '../../lib/i18n-context';

const SECTIONS = ['about', 'experience', 'projects', 'contact'];

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}

export default function Header() {
  const { t } = useI18n();
  const { pathname } = useLocation();
  const scrolled = useScrolled();
  const onHome = pathname === '/';

  // Na Home rola direto até a seção (funciona mesmo clicando no mesmo link duas vezes);
  // nas demais páginas o Link leva a "/#secao" e o ScrollToTop cuida da rolagem.
  function handleSectionClick(e, id) {
    if (!onHome) return;
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth' });
    window.history.replaceState(null, '', `#${id}`);
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled ? 'border-b border-line bg-background/85 backdrop-blur-md' : 'border-b border-transparent bg-background'
      }`}
    >
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          aria-label={t.nav.home}
          onClick={(e) => {
            if (onHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              window.history.replaceState(null, '', '/');
            }
          }}
          className="group flex min-h-11 min-w-11 items-center gap-2 rounded-md font-mono text-sm font-semibold text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-xs text-on-primary transition-colors duration-200 group-hover:bg-accent">
            RM
          </span>
          <span className="hidden sm:inline">
            rafael<span className="text-accent">.</span>menezes
          </span>
        </Link>

        <nav aria-label={t.nav.label} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {SECTIONS.map((id) => (
              <li key={id}>
                <Link
                  to={`/#${id}`}
                  onClick={(e) => handleSectionClick(e, id)}
                  className="rounded-full px-3.5 py-2 font-mono text-xs font-medium uppercase tracking-wider text-muted transition-colors duration-200 hover:bg-subtle hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {t.nav[id]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <LanguageSwitcher />
      </div>
    </header>
  );
}
