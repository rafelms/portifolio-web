import { Moon, Sun } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { useTheme } from '@/lib/theme-context';

export default function ThemeToggle() {
  const { t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const dark = theme === 'dark';
  const label = dark ? t.nav.lightTheme : t.nav.darkTheme;
  const Icon = dark ? Sun : Moon;

  return (
    <button type="button" className="button-icon" aria-label={label} title={label} onClick={(e) => toggleTheme(e.currentTarget)}>
      <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
