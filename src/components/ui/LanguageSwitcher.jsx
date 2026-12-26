import { useI18n } from '@/lib/i18n-context';

const LANGUAGES = [
  { code: 'pt', label: 'PT', name: 'Português' },
  { code: 'en', label: 'EN', name: 'English' },
];

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div role="group" aria-label={t.nav.language} className="flex rounded-full bg-fill p-0.5">
      {LANGUAGES.map(({ code, label, name }) => (
        <button
          key={code}
          type="button"
          title={name}
          aria-pressed={locale === code}
          onClick={() => setLocale(code)}
          className="segment min-w-12"
        >
          {label}
        </button>
      ))}
    </div>
  );
}
