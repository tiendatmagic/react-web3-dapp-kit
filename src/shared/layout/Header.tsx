import { Menu, Search } from 'lucide-react';
import { useActiveWalletChain } from 'thirdweb/react';
import { APP_CONFIG } from '@/core/config/app.config';
import { getChainLabel } from '@/core/config/chains.config';
import { useCommandPalette } from '@/core/contexts/command-palette.context';
import { useI18n } from '@/core/contexts/i18n.context';
import { getChainColor } from '@/core/utils/blockchain.utils';
import { ConnectWalletButton } from '@/shared/components/ConnectWalletButton';
import { Kbd } from '@/shared/components/Kbd';
import { LanguageSelector } from '@/shared/components/LanguageSelector';
import { NetworkBadge } from '@/shared/components/NetworkBadge';

interface HeaderProps {
  onNavigate: (path: string) => void;
  onOpenMobileMenu: () => void;
}

export function Header({ onNavigate, onOpenMobileMenu }: HeaderProps) {
  const { t } = useI18n();
  const { open: openCommandPalette } = useCommandPalette();
  const activeChain = useActiveWalletChain();

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-slate-200/50 sm:h-20 dark:border-slate-900/60">
      <div aria-hidden="true" className="glass-header pointer-events-none absolute inset-0" />

      <div className="app-container relative z-10 flex h-full min-w-0 items-center justify-between gap-1.5 min-[380px]:gap-2 sm:gap-3">
        <div className="flex shrink-0 items-center gap-1.5 min-[380px]:gap-2 sm:gap-3 lg:hidden">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label={t('nav.open_menu')}
            className="relative flex h-8 w-8 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-xl border border-slate-200/60 bg-slate-100/80 text-slate-700 shadow-xs select-none transition-[transform,scale,background-color] duration-150 after:absolute after:-inset-1.5 after:content-[''] hover:bg-slate-200/80 active:scale-95 min-[380px]:h-9 min-[380px]:w-9 sm:h-10 sm:w-10 dark:border-slate-800/60 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:bg-slate-800/80"
          >
            <Menu className="h-4 w-4 min-[380px]:h-5 min-[380px]:w-5" strokeWidth={2} />
          </button>

          <a
            href="/"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                e.preventDefault();
                onNavigate('/');
              }
            }}
            className="flex shrink-0 cursor-pointer items-center gap-2 select-none"
          >
            <img
              src={APP_CONFIG.logoPath}
              alt={`${APP_CONFIG.name} logo`}
              className="h-8 w-8 shrink-0 rounded-xl object-contain sm:h-10 sm:w-10"
            />
            <span className="hidden text-lg font-black tracking-tight sm:inline">
              <span className="text-primary">React</span>
              <span className="text-secondary">Web3</span>
            </span>
          </a>
        </div>

        <div className="hidden min-w-0 flex-1 items-center lg:flex">
          {activeChain && (
            <div className="inline-flex max-w-full min-w-0 items-center gap-2 text-xs font-bold text-slate-600 select-none dark:text-slate-300">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: getChainColor(activeChain.id) }}
              />
              <span className="truncate whitespace-nowrap">{getChainLabel(activeChain.id)}</span>
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1 min-[380px]:gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label={t('command_palette.action_open_palette')}
            className="hidden h-9 shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-slate-200/60 bg-slate-100/80 px-2.5 text-slate-500 shadow-xs select-none transition-[transform,scale,background-color,box-shadow] duration-200 hover:bg-slate-200/80 hover:text-slate-900 active:scale-[0.98] sm:flex sm:h-10 sm:px-3 dark:border-slate-800/60 dark:bg-slate-900/80 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-white"
          >
            <Search className="h-4 w-4 shrink-0" strokeWidth={2.2} />
            <span className="hidden text-xs font-bold whitespace-nowrap xl:inline">
              {t('header.quick_search')}
            </span>
            <span className="ml-0.5 hidden items-center gap-0.5 sm:inline-flex">
              <Kbd>Ctrl</Kbd>
              <Kbd>K</Kbd>
            </span>
          </button>
          <LanguageSelector />
          <NetworkBadge />
          <ConnectWalletButton />
        </div>
      </div>
    </header>
  );
}
