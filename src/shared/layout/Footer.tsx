import { APP_CONFIG } from '@/core/config/app.config';
import { useI18n } from '@/core/contexts/i18n.context';
import { Badge } from '@/shared/components/Badge';
import type { AppRoute } from './Header';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

const STACK_ITEMS = ['React 19', 'Vite 6', 'Tailwind CSS v4', 'thirdweb v5', 'TypeScript'];

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useI18n();

  return (
    <footer className="mt-12 border-t border-slate-200/60 bg-white/70 dark:border-slate-800/60 dark:bg-slate-900/40">
      <div className="app-container py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <img
                src={APP_CONFIG.logoPath}
                alt={`${APP_CONFIG.name} logo`}
                className="h-9 w-9 rounded-xl object-contain"
              />
              <div>
                <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {APP_CONFIG.name}
                </div>
                <div className="text-[10px] font-bold tracking-[0.18em] text-primary uppercase">
                  {APP_CONFIG.tagline}
                </div>
              </div>
            </div>
            <p className="max-w-md text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              {t('footer.brand_desc')}
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h4 className="text-xs font-extrabold tracking-wider text-slate-900 uppercase dark:text-white">
              {t('footer.links_title')}
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="select-none transition-opacity duration-150 hover:text-primary hover:opacity-90"
                >
                  {t('nav.home')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('web3-demo')}
                  className="select-none transition-opacity duration-150 hover:text-primary hover:opacity-90"
                >
                  {t('nav.web3_demo')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('components')}
                  className="select-none transition-opacity duration-150 hover:text-primary hover:opacity-90"
                >
                  {t('nav.components')}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h4 className="text-xs font-extrabold tracking-wider text-slate-900 uppercase dark:text-white">
              {t('footer.stack_title')}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {STACK_ITEMS.map((item) => (
                <Badge key={item} variant="secondary" size="sm">
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-8 border-t border-slate-200/60 pt-5 text-center text-[11px] font-medium text-slate-500 sm:text-left dark:border-slate-800/60 dark:text-slate-400">
          {t('footer.copyright')}
        </p>
      </div>
    </footer>
  );
}
