import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronLeft, Home, Moon, Sun, Wallet } from 'lucide-react';
import { useActiveWalletChain, useSwitchActiveWalletChain } from 'thirdweb/react';
import { APP_CONFIG } from '@/core/config/app.config';
import { SUPPORTED_CHAINS, getChainLabel } from '@/core/config/chains.config';
import { useI18n } from '@/core/contexts/i18n.context';
import { useTheme } from '@/core/contexts/theme.context';
import { useToast } from '@/core/contexts/toast.context';
import { SUPPORTED_LANGUAGES } from '@/core/i18n/i18n.types';
import { getChainColor } from '@/core/utils/blockchain.utils';
import { formatWeb3Error } from '@/core/utils/web3-error.utils';
import { ThemeSwitcher } from '@/shared/components/ThemeSwitcher';
import { Tooltip } from '@/shared/components/Tooltip';

interface SidebarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const STORAGE_KEY = 'rww_sidebar_collapsed';
const DRAWER_CLOSE_MS = 180;

const NAV_ITEMS = [
  { id: 'home', path: '/', labelKey: 'nav.home', icon: Home },
  { id: 'web3-demo', path: '/web3-demo', labelKey: 'nav.web3_demo', icon: Wallet },
] as const;

function isNavActive(itemId: 'home' | 'web3-demo', currentPath: string): boolean {
  if (itemId === 'web3-demo') {
    return currentPath === '/web3-demo' || currentPath.startsWith('/web3-demo/');
  }
  return !currentPath.startsWith('/web3-demo');
}

export function Sidebar({
  currentPath,
  onNavigate,
  mobileOpen,
  onMobileClose,
}: SidebarProps) {
  const { lang, setLang, t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const activeChain = useActiveWalletChain();
  const switchChain = useSwitchActiveWalletChain();

  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [drawerClosing, setDrawerClosing] = useState(false);
  const [switchingChainId, setSwitchingChainId] = useState<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  function toggleCollapsed() {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
      } catch {
        return next;
      }
      return next;
    });
  }

  useEffect(() => {
    if (mobileOpen) {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      setDrawerClosing(false);
      setDrawerMounted(true);
    } else if (drawerMounted && !drawerClosing) {
      setDrawerClosing(true);
      closeTimerRef.current = window.setTimeout(() => {
        setDrawerMounted(false);
        setDrawerClosing(false);
        closeTimerRef.current = null;
      }, DRAWER_CLOSE_MS);
    }
  }, [mobileOpen, drawerMounted, drawerClosing]);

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
      if (e.key === 'Escape') onMobileClose();
    }
    function handleResize() {
      if (window.innerWidth >= 1024) onMobileClose();
    }

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [drawerMounted, onMobileClose]);

  function handleNavClick(path: string) {
    onNavigate(path);
    onMobileClose();
  }

  async function handleSelectChain(chainId: number) {
    const target = SUPPORTED_CHAINS.find((c) => c.id === chainId);
    if (!target || target.id === activeChain?.id) return;
    try {
      setSwitchingChainId(chainId);
      await switchChain(target);
      onMobileClose();
    } catch (err) {
      showToast(formatWeb3Error(err, t, 'switch'), 'error');
    } finally {
      setSwitchingChainId(null);
    }
  }

  return (
    <>
      <aside
        className={`sticky top-0 z-50 hidden h-[100dvh] shrink-0 flex-col overflow-visible border-r border-slate-200/60 bg-white shadow-sm select-none transition-[width] duration-[240ms] ease-[cubic-bezier(0.2,0,0,1)] lg:flex dark:border-slate-900/70 dark:bg-slate-950 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <Tooltip
          content={collapsed ? t('sidebar.expand') : t('sidebar.collapse')}
          placement="right"
          className="absolute top-10 -right-3.5 z-10 -translate-y-1/2"
        >
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label={collapsed ? t('sidebar.expand') : t('sidebar.collapse')}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-500 shadow-sm transition-[transform,background-color] duration-150 hover:bg-slate-100 hover:text-primary active:scale-95 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <ChevronLeft
              className={`h-4 w-4 shrink-0 origin-center transition-transform duration-[240ms] ease-[cubic-bezier(0.2,0,0,1)] ${
                collapsed ? 'rotate-180' : ''
              }`}
              strokeWidth={2.2}
            />
          </button>
        </Tooltip>

        <div className="flex h-full w-full flex-col overflow-hidden">
          <a
            href="/"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                e.preventDefault();
                onNavigate('/');
              }
            }}
            className="flex h-20 shrink-0 cursor-pointer items-center gap-3 overflow-hidden border-b border-slate-200/50 px-[18px] dark:border-slate-900/60"
          >
            <img
              src={APP_CONFIG.logoPath}
              alt={`${APP_CONFIG.name} logo`}
              className="h-11 w-11 shrink-0 rounded-xl object-contain"
            />
            <div
              className={`flex min-w-0 flex-1 flex-col overflow-hidden select-none ${
                collapsed ? 'pointer-events-none opacity-0' : 'opacity-100'
              }`}
              aria-hidden={collapsed || undefined}
            >
              <span className="mb-1 block truncate text-base leading-none font-black tracking-tight text-slate-800 dark:text-white">
                <span className="text-primary">React</span>
                <span className="text-secondary">Web3</span>
              </span>
              <span className="block truncate text-[10px] leading-none font-semibold text-slate-400 dark:text-slate-500">
                {t('nav.tagline')}
              </span>
            </div>
          </a>

          <nav
            className="no-scrollbar relative flex-1 space-y-1.5 overflow-x-hidden overflow-y-auto px-4 py-6"
            aria-label={t('common.menu')}
          >
            {NAV_ITEMS.map(({ id, path, labelKey, icon: Icon }) => {
              const active = isNavActive(id, currentPath);
              const link = (
                <a
                  key={id}
                  href={path}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                      e.preventDefault();
                      handleNavClick(path);
                    }
                  }}
                  aria-current={active ? 'page' : undefined}
                  aria-label={collapsed ? t(labelKey) : undefined}
                  className={`relative z-10 flex h-11 w-full cursor-pointer items-center overflow-hidden rounded-xl text-sm select-none transition-[background-color] duration-150 ${
                    active
                      ? 'bg-primary/10 font-extrabold text-primary'
                      : 'font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span className="flex h-11 w-12 shrink-0 items-center justify-center">
                    <Icon className="h-5 w-5 shrink-0" strokeWidth={2} />
                  </span>
                  <span
                    className={`min-w-0 flex-1 truncate pr-2 ${collapsed ? 'opacity-0' : 'opacity-100'}`}
                    aria-hidden={collapsed || undefined}
                  >
                    {t(labelKey)}
                  </span>
                </a>
              );

              if (collapsed) {
                return (
                  <Tooltip key={id} content={t(labelKey)} placement="right" className="w-full">
                    {link}
                  </Tooltip>
                );
              }
              return link;
            })}
          </nav>

          <div className="mt-auto shrink-0 overflow-hidden border-t border-slate-200/50 bg-slate-100/30 dark:border-slate-900/60 dark:bg-slate-900/20">
            {collapsed ? (
              <div className="flex w-20 items-center justify-center py-4">
                <Tooltip
                  content={theme === 'dark' ? t('theme.to_light') : t('theme.to_dark')}
                  placement="right"
                >
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={theme === 'dark' ? t('theme.to_light') : t('theme.to_dark')}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200/60 bg-slate-100 text-primary shadow-xs select-none transition-[transform,scale,background-color] duration-150 hover:bg-slate-200 active:scale-95 dark:border-slate-800/60 dark:bg-slate-900 dark:hover:bg-slate-800"
                  >
                    {theme === 'dark' ? (
                      <Sun className="h-4 w-4" strokeWidth={2.2} />
                    ) : (
                      <Moon className="h-4 w-4" strokeWidth={2.2} />
                    )}
                  </button>
                </Tooltip>
              </div>
            ) : (
              <div className="flex w-64 items-center justify-between px-4 py-4">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {t('sidebar.theme_label')}
                </span>
                <ThemeSwitcher />
              </div>
            )}
          </div>
        </div>
      </aside>

      {drawerMounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[80] select-none lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={t('common.menu')}
          >
            <div
              className={`absolute inset-0 bg-black/50 ${
                drawerClosing ? 'animate-modal-backdrop-out' : 'animate-modal-backdrop-in'
              }`}
              onClick={onMobileClose}
            />

            <aside
              style={{
                animation: drawerClosing
                  ? `drawerLeftOut ${DRAWER_CLOSE_MS}ms cubic-bezier(0.4, 0, 1, 1) forwards`
                  : 'drawerLeftIn 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
              }}
              className="glass-dialog absolute inset-y-0 left-0 flex h-[100dvh] w-72 flex-col border-r border-slate-200/60 bg-white sm:w-80 dark:border-slate-900/70 dark:bg-slate-950"
            >
              <a
                href="/"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                    e.preventDefault();
                    handleNavClick('/');
                  }
                }}
                className="flex h-16 shrink-0 cursor-pointer items-center gap-3.5 border-b border-slate-200/50 px-6 sm:h-20 dark:border-slate-900/60"
              >
                <img
                  src={APP_CONFIG.logoPath}
                  alt={`${APP_CONFIG.name} logo`}
                  className="h-10 w-10 shrink-0 rounded-xl object-contain"
                />
                <div className="flex flex-col select-none">
                  <span className="mb-1 text-base leading-none font-black tracking-tight text-slate-800 dark:text-white">
                    <span className="text-primary">React</span>
                    <span className="text-secondary">Web3</span>
                  </span>
                  <span className="text-[10px] leading-none font-semibold text-slate-400 dark:text-slate-500">
                    {t('nav.tagline')}
                  </span>
                </div>
              </a>

              <nav className="flex-1 space-y-1.5 overflow-y-auto px-4 py-6">
                {NAV_ITEMS.map(({ id, path, labelKey, icon: Icon }) => {
                  const active = isNavActive(id, currentPath);
                  return (
                    <a
                      key={id}
                      href={path}
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                          e.preventDefault();
                          handleNavClick(path);
                        }
                      }}
                      aria-current={active ? 'page' : undefined}
                      className={`flex cursor-pointer items-center gap-3.5 rounded-xl px-4 py-3 text-sm select-none transition-[background-color] duration-150 ${
                        active
                          ? 'bg-primary/10 font-extrabold text-primary'
                          : 'font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <Icon className="h-5 w-5 shrink-0" strokeWidth={2} />
                      <span className="truncate">{t(labelKey)}</span>
                    </a>
                  );
                })}
              </nav>

              <div className="mt-auto shrink-0 space-y-3 border-t border-slate-200/50 bg-slate-100/30 px-5 py-4 dark:border-slate-900/60 dark:bg-slate-900/20">
                {activeChain && (
                  <div className="space-y-1.5">
                    <p className="form-label px-1">{t('wallet.select_network')}</p>
                    <div className="custom-scrollbar max-h-40 space-y-1 overflow-y-auto pr-0.5">
                      {SUPPORTED_CHAINS.map((chain) => {
                        const active = chain.id === activeChain.id;
                        return (
                          <button
                            key={chain.id}
                            type="button"
                            disabled={switchingChainId !== null}
                            onClick={() => void handleSelectChain(chain.id)}
                            className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-xs font-bold whitespace-nowrap select-none transition-[background-color,opacity] duration-150 ${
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
                          className={`cursor-pointer rounded-lg py-1.5 text-xs font-bold select-none transition-[background-color,opacity] duration-150 ${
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
                  <ThemeSwitcher />
                </div>
              </div>
            </aside>
          </div>,
          document.body,
        )}
    </>
  );
}
