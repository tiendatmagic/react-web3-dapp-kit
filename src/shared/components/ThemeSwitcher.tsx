import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/core/contexts/theme.context';
import { useI18n } from '@/core/contexts/i18n.context';
import { Button } from '@/shared/components/Button';

export function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useI18n();

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? t('theme.to_light') : t('theme.to_dark')}
    >
      {theme === 'dark' ? (
        <Sun className="h-4 w-4 text-amber-400" strokeWidth={2} />
      ) : (
        <Moon className="h-4 w-4" strokeWidth={2} />
      )}
    </Button>
  );
}
