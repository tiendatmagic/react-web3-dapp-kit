import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Home, LayoutGrid, Menu, Moon, Sun, Wallet, X } from 'lucide-react';
import { useActiveWalletChain, useSwitchActiveWalletChain } from 'thirdweb/react';
import { APP_CONFIG } from '@/core/config/app.config';
import { SUPPORTED_CHAINS, getChainLabel } from '@/core/config/chains.config';
import { useI18n } from '@/core/contexts/i18n.context';
import { useTheme } from '@/core/contexts/theme.context';
import { useToast } from '@/core/contexts/toast.context';
import { SUPPORTED_LANGUAGES } from '@/core/i18n/i18n.types';
import { getChainColor } from '@/core/utils/blockchain.utils';
import { formatWeb3Error } from '@/core/utils/web3-error.utils';
import { Button } from '@/shared/components/Button';
import { ConnectWalletButton } from '@/shared/components/ConnectWalletButton';
import { LanguageSelector } from '@/shared/components/LanguageSelector';
import { NetworkBadge } from '@/shared/components/NetworkBadge';
import { ThemeSwitcher } from '@/shared/components/ThemeSwitcher';

export type AppRoute = 'home' | 'web3-demo' | 'components';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_ITEMS: { id: AppRoute; labelKey: string; icon: typeof Home }[] = [
  { id: 'home', labelKey: 'nav.home', icon: Home },
  { id: 'web3-demo', labelKey: 'nav.web3_demo', icon: Wallet },
  { id: 'components', labelKey: 'nav.components', icon: LayoutGrid },
];

const DRAWER_CLOSE_MS = 180;

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const { lang, setLang, t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const activeChain = useActiveWalletChain();
  const switchChain = useSwitchActiveWalletChain();
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [drawerClosing, setDrawerClosing] = useState(false);
  const [switchingChainId, setSwitchingChainId] = useState<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const openDrawer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setDrawerClosing(false);
    setDrawerMounted(true);
  }, []);

  const closeDrawer = useCallback(() => {
    if (!drawerMounted || drawerClosing) return;
    setDrawerClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setDrawerMounted(false);
      setDrawerClosing(false);
      closeTimerRef.current = null;
    }, DRAWER_CLOSE_MS);
  }, [drawerMounted, drawerClosing]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!drawerMounted) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') closeDrawer();
    }
    function handleResize() {
      if (window.innerWidth >= 1024) {
        if (closeTimerRef.current !== null) {
          window.clearTimeout(closeTimerRef.current);
          closeTimerRef.current = null;
        }
        setDrawerMounted(false);
        setDrawerClosing(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [drawerMounted, closeDrawer]);

  function handleNavClick(route: AppRoute) {
    onNavigate(route);
    closeDrawer();
  }

  async function handleSelectChain(chainId: number) {
    const target = SUPPORTED_CHAINS.find((c) => c.id === chainId);
    if (!target || target.id === activeChain?.id) return;
    try {
      setSwitchingChainId(chainId);
      await switchChain(target);
      closeDrawer();
    } catch (err) {
      showToast(formatWeb3Error(err, t, 'switch'), 'error');
    } finally {
      setSwitchingChainId(null);
    }
  }

  return (
    <header className="sticky top-0 z-40">
      <div className="glass-header pointer-events-none absolute inset-0 border-b border-slate-200/60 dark:border-slate-800/60" />

      <div className="app-container relative flex h-16 items-center justify-between gap-2 sm:gap-3 lg:gap-4">
        <div className="flex min-w-0 items-center gap-4 lg:gap-5 xl:gap-7">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex shrink-0 items-center gap-2.5 text-left select-none"
          >
            <img
              src={APP_CONFIG.logoPath}
              alt={`${APP_CONFIG.name} logo`}
              className="h-8 w-8 shrink-0 rounded-xl object-contain min-[380px]:h-9 min-[380px]:w-9"
            />
            <div className="hidden min-w-0 leading-tight min-[440px]:block">
              <div className="truncate text-sm font-extrabold tracking-tight text-slate-900 xl:text-base dark:text-white">
                {APP_CONFIG.name}
              </div>
              <div className="hidden truncate text-[11px] font-semibold text-slate-500 sm:block dark:text-slate-400">
                {t('nav.tagline')}
              </div>
            </div>
          </button>

          <nav className="hidden items-center gap-1 lg:flex" aria-label={t('footer.links_title')}>
            {NAV_ITEMS.map(({ id, labelKey, icon: Icon }) => {
              const active = currentRoute === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavClick(id)}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-sm font-bold whitespace-nowrap select-none transition-[transform,scale,background-color,box-shadow,opacity] duration-200 active:scale-[0.98] xl:gap-2 xl:px-3.5 ${
                    active
                      ? 'bg-primary/[0.08] text-primary dark:bg-primary/[0.15]'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
                  {t(labelKey)}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex min-w-0 shrink-0 items-center gap-1.5 min-[380px]:gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <NetworkBadge />
            <LanguageSelector />
            <ThemeSwitcher />
          </div>

          <ConnectWalletButton />

          <Button
            variant="outline"
            size="icon"
            onClick={openDrawer}
            aria-label={t('nav.open_menu')}
            aria-expanded={drawerMounted && !drawerClosing}
            className="h-9 w-9 shrink-0 min-[380px]:h-10 min-[380px]:w-10 lg:hidden"
          >
            <Menu className="h-4 w-4" strokeWidth={2.2} />
          </Button>
        </div>
      </div>

      {drawerMounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[60] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={t('footer.links_title')}
          >
            <div
              className={`absolute inset-0 bg-black/40 ${
                drawerClosing ? 'animate-modal-backdrop-out' : 'animate-modal-backdrop-in'
              }`}
              onClick={closeDrawer}
            />

            <aside
              style={{
                animation: drawerClosing
                  ? `drawerSlideOut ${DRAWER_CLOSE_MS}ms cubic-bezier(0.4, 0, 1, 1) forwards`
                  : 'drawerSlideIn 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
              }}
              className="absolute top-0 right-0 flex h-full w-[min(296px,84vw)] flex-col border-l border-slate-200/60 bg-white shadow-xl dark:border-slate-800/60 dark:bg-slate-900"
            >
              <div className="flex h-16 shrink-0 items-center justify-between px-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <img
                    src={APP_CONFIG.logoPath}
                    alt={`${APP_CONFIG.name} logo`}
                    className="h-8 w-8 shrink-0 rounded-xl object-contain"
                  />
                  <span className="truncate text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {APP_CONFIG.name}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={closeDrawer}
                  aria-label={t('nav.close_menu')}
                >
                  <X className="h-4 w-4" strokeWidth={2.2} />
                </Button>
              </div>

              <nav className="custom-scrollbar flex-1 space-y-1 overflow-y-auto px-3 py-2">
                {NAV_ITEMS.map(({ id, labelKey, icon: Icon }) => {
                  const active = currentRoute === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleNavClick(id)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold select-none transition-[transform,scale,background-color,opacity] duration-200 active:scale-[0.98] ${
                        active
                          ? 'bg-primary/[0.08] text-primary dark:bg-primary/[0.15]'
                          : 'text-slate-700 hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
                      {t(labelKey)}
                    </button>
                  );
                })}
              </nav>

              <div className="shrink-0 space-y-2.5 border-t border-slate-200/60 p-4 md:hidden dark:border-slate-800/60">
                {activeChain && (
                  <div className="space-y-1.5">
                    <p className="form-label px-1">{t('wallet.select_network')}</p>
                    <div className="custom-scrollbar max-h-44 space-y-1 overflow-y-auto pr-0.5">
                      {SUPPORTED_CHAINS.map((chain) => {
                        const active = chain.id === activeChain.id;
                        return (
                          <button
                            key={chain.id}
                            type="button"
                            disabled={switchingChainId !== null}
                            onClick={() => void handleSelectChain(chain.id)}
                            aria-label={getChainLabel(chain.id)}
                            className={`flex w-full items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-xs font-bold whitespace-nowrap select-none transition-[background-color,opacity] duration-150 ${
                              active
                                ? 'border-primary/40 bg-primary/[0.08] text-primary dark:bg-primary/[0.15]'
                                : 'border-slate-200/60 text-slate-600 hover:bg-slate-100/80 dark:border-slate-800/60 dark:text-slate-300 dark:hover:bg-slate-800/60'
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              <span
                                className="h-2.5 w-2.5 shrink-0 rounded-full"
                                style={{ backgroundColor: getChainColor(chain.id) }}
                              />
                              <span className="truncate">{getChainLabel(chain.id)}</span>
                            </span>
                            {active ? (
                              <Check className="h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={3} />
                            ) : (
                              <span className="shrink-0 font-mono text-[10px] text-slate-400">
                                {chain.id}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <div className="grid flex-1 grid-cols-2 gap-1 rounded-xl border border-slate-200/60 p-1 dark:border-slate-800/60">
                    {SUPPORTED_LANGUAGES.map((item) => {
                      const active = item.code === lang;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => setLang(item.code)}
                          aria-label={item.nativeName}
                          className={`rounded-lg py-1.5 text-xs font-bold select-none transition-[background-color,opacity] duration-150 ${
                            active
                              ? 'bg-primary/[0.1] text-primary dark:bg-primary/[0.2]'
                              : 'text-slate-600 hover:bg-slate-100/80 dark:text-slate-400 dark:hover:bg-slate-800/60'
                          }`}
                        >
                          {item.shortLabel}
                        </button>
                      );
                    })}
                  </div>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={toggleTheme}
                    aria-label={theme === 'dark' ? t('theme.to_light') : t('theme.to_dark')}
                    className="h-[38px] w-[38px] shrink-0"
                  >
                    {theme === 'dark' ? (
                      <Sun className="h-4 w-4 text-amber-400" strokeWidth={2} />
                    ) : (
                      <Moon className="h-4 w-4" strokeWidth={2} />
                    )}
                  </Button>
                </div>
              </div>
            </aside>
          </div>,
          document.body,
        )}
    </header>
  );
}
