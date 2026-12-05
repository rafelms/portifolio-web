import { useI18n } from '../../lib/i18n-context';

const LANGUAGES = [
  { code: 'pt', label: 'BR', flag: '/assets/brazil.svg', title: 'Português' },
  { code: 'en', label: 'EN', flag: '/assets/usa.svg', title: 'English' },
];

export default function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <div
      role="group"
      aria-label="Idioma / Language"
      className="flex items-center gap-0.5 rounded-full border border-line bg-surface p-1 shadow-soft"
    >
      {LANGUAGES.map(({ code, label, flag, title }) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            title={title}
            className={`flex min-h-[36px] items-center gap-1.5 rounded-full px-2.5 font-mono text-xs font-semibold tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              active ? 'bg-primary text-on-primary' : 'text-muted hover:bg-subtle hover:text-text'
            }`}
          >
            <img
              src={flag}
              alt=""
              aria-hidden="true"
              className={`h-4 w-4 rounded-full object-cover transition-opacity duration-200 ${active ? 'opacity-100' : 'opacity-70'}`}
            />
            {label}
          </button>
        );
      })}
    </div>
  );
}
