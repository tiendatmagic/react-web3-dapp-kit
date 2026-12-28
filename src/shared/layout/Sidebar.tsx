import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, Home, Moon, Sun, Wallet } from 'lucide-react';
import { APP_CONFIG } from '@/core/config/app.config';
import { useI18n } from '@/core/contexts/i18n.context';
import { useTheme } from '@/core/contexts/theme.context';
import { lockBodyScroll } from '@/core/utils/scroll-lock.utils';
import { ThemeSwitcher } from '@/shared/components/ThemeSwitcher';
import { Tooltip } from '@/shared/components/Tooltip';

interface SidebarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const STORAGE_KEY = 'rww_sidebar_collapsed';
const DRAWER_CLOSE_MS = 200;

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
  const { t } = useI18n();
  const { theme, toggleTheme } = useTheme();

  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(mobileOpen);
  const mountedRef = useRef(mobileOpen);
  const closeTimerRef = useRef<number | null>(null);
  const openRaf1Ref = useRef<number | null>(null);
  const openRaf2Ref = useRef<number | null>(null);
  const openedAtRef = useRef<number>(0);
  const onMobileCloseRef = useRef(onMobileClose);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const mobileDialogRef = useRef<HTMLDivElement>(null);
  onMobileCloseRef.current = onMobileClose;

  const clearTimers = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openRaf1Ref.current !== null) {
      window.cancelAnimationFrame(openRaf1Ref.current);
      openRaf1Ref.current = null;
    }
    if (openRaf2Ref.current !== null) {
      window.cancelAnimationFrame(openRaf2Ref.current);
      openRaf2Ref.current = null;
    }
  }, []);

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
      clearTimers();
      openedAtRef.current = Date.now();
      mountedRef.current = true;
      setDrawerMounted(true);
      openRaf1Ref.current = window.requestAnimationFrame(() => {
        openRaf1Ref.current = null;
        openRaf2Ref.current = window.requestAnimationFrame(() => {
          openRaf2Ref.current = null;
          setDrawerVisible(true);
        });
      });
    } else if (mountedRef.current) {
      clearTimers();
      setDrawerVisible(false);
      closeTimerRef.current = window.setTimeout(() => {
        mountedRef.current = false;
        setDrawerMounted(false);
        closeTimerRef.current = null;
      }, DRAWER_CLOSE_MS);
    }
    return clearTimers;
  }, [clearTimers, mobileOpen]);

  useEffect(() => {
    if (!drawerMounted) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const releaseScroll = lockBodyScroll();
    const firstFocusable = mobileDialogRef.current?.querySelector('a, button') as HTMLElement | null;
    firstFocusable?.focus({ preventScroll: true });

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && !e.defaultPrevented) {
        e.preventDefault();
        onMobileCloseRef.current();
      }
    }
    function handleResize() {
      if (window.innerWidth >= 1024) onMobileCloseRef.current();
    }

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      releaseScroll();
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      previousFocusRef.current?.focus({ preventScroll: true });
    };
  }, [drawerMounted]);

  function handleNavClick(path: string) {
    onNavigate(path);
    onMobileClose();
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
            ref={mobileDialogRef}
            className={`fixed inset-0 z-[100] select-none lg:hidden ${
              drawerVisible ? '' : 'pointer-events-none'
            }`}
            role="dialog"
            aria-modal="true"
            aria-label={t('common.menu')}
          >
            <div
              aria-hidden="true"
              className={`absolute inset-0 touch-manipulation bg-black/50 transition-opacity ${
                drawerVisible
                  ? 'opacity-100 duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
                  : 'opacity-0 duration-[180ms] ease-[cubic-bezier(0.4,0,1,1)]'
              }`}
              onClick={() => {
                if (!drawerVisible) return;
                if (Date.now() - openedAtRef.current < 180) return;
                onMobileClose();
              }}
            />

            <aside
              className={`absolute inset-y-0 left-0 flex h-full w-72 max-w-[80vw] flex-col border-r border-slate-200/60 bg-white shadow-2xl transition-transform sm:w-80 dark:border-slate-900/70 dark:bg-slate-950 ${
                drawerVisible
                  ? 'translate-x-0 duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
                  : '-translate-x-full duration-[180ms] ease-[cubic-bezier(0.4,0,1,1)]'
              }`}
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

              <div className="mt-auto shrink-0 border-t border-slate-200/50 bg-slate-100/30 px-5 py-4 dark:border-slate-900/60 dark:bg-slate-900/20">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {t('sidebar.theme_label')}
                  </span>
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
