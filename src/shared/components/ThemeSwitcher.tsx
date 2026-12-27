import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme, type ThemeMode } from '@/core/contexts/theme.context';
import { useI18n } from '@/core/contexts/i18n.context';

export function ThemeSwitcher() {
  const { themeMode, setThemeMode } = useTheme();
  const { t } = useI18n();

  const pillTransform =
    themeMode === 'light'
      ? 'translateX(0%)'
      : themeMode === 'auto'
        ? 'translateX(100%)'
        : 'translateX(200%)';

  const modes: { id: ThemeMode; label: string; Icon: typeof Sun }[] = [
    { id: 'light', label: t('theme.light'), Icon: Sun },
    { id: 'auto', label: t('theme.auto'), Icon: Monitor },
    { id: 'dark', label: t('theme.dark'), Icon: Moon },
  ];

  return (
    <div
      role="radiogroup"
      aria-label={t('sidebar.theme_label')}
      className="relative inline-flex items-center rounded-full border border-slate-200/60 bg-slate-100 p-0.5 select-none dark:border-slate-800/60 dark:bg-slate-900"
    >
      <div
        aria-hidden="true"
        style={{ transform: pillTransform }}
        className="theme-switcher-pill pointer-events-none absolute inset-y-0.5 left-0.5 z-0 w-[calc((100%-4px)/3)] transform-gpu rounded-full border border-slate-200/40 bg-white shadow-xs transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] dark:border-slate-700/50 dark:bg-slate-800 dark:shadow-slate-950/40"
      />

      {modes.map(({ id, label, Icon }) => {
        const active = themeMode === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => setThemeMode(id)}
            className={`relative z-10 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full select-none ${
              active
                ? 'font-bold text-primary'
                : 'text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200'
            }`}
          >
            <Icon className="h-3.5 w-3.5" strokeWidth={active ? 2.2 : 1.75} />
          </button>
        );
      })}
    </div>
  );
}
