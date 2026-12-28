import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Globe, Home, Layers, LogOut, Moon, Sun, Wallet } from 'lucide-react';
import { useActiveWallet, useDisconnect } from 'thirdweb/react';
import { COMPONENT_CATALOG } from '@/core/config/component-catalog.config';
import { isThirdwebConfigured } from '@/core/config/thirdweb.config';
import { useI18n } from '@/core/contexts/i18n.context';
import { useTheme } from '@/core/contexts/theme.context';
import { Alert, CommandPalette, SkeletonLoader, type CommandItem } from '@/shared/components';
import { Header } from '@/shared/layout/Header';
import { RouteErrorBoundary } from '@/shared/layout/RouteErrorBoundary';
import { Sidebar } from '@/shared/layout/Sidebar';
import { HomePage } from '@/features/home/HomePage';

const ComponentDetailPage = lazy(() =>
  import('@/features/components/ComponentDetailPage').then((m) => ({
    default: m.ComponentDetailPage,
  })),
);

const Web3DemoPage = lazy(() =>
  import('@/features/web3-demo/Web3DemoPage').then((m) => ({
    default: m.Web3DemoPage,
  })),
);

interface RouteLocation {
  pathname: string;
  search: string;
}

function normalizePathname(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/';
}

function readLocation(): RouteLocation {
  return {
    pathname: normalizePathname(window.location.pathname),
    search: window.location.search,
  };
}

export function App() {
  const [location, setLocation] = useState<RouteLocation>(readLocation);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastGKeyTimeRef = useRef<number>(0);
  const { lang, setLang, t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const activeWallet = useActiveWallet();
  const { disconnect } = useDisconnect();

  const navigate = useCallback((nextPath: string) => {
    const [rawPathname, rawSearch = ''] = nextPath.split('?');
    const cleanPathname = normalizePathname(rawPathname);
    const cleanSearch = rawSearch ? `?${rawSearch}` : '';
    const fullNext = `${cleanPathname}${cleanSearch}`;
    const fullCurrent = `${window.location.pathname}${window.location.search}`;
    if (fullCurrent !== fullNext) {
      window.history.pushState({ path: fullNext }, '', fullNext);
    }
    setLocation({ pathname: cleanPathname, search: cleanSearch });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    function handlePopState() {
      setLocation(readLocation());
      setMobileMenuOpen(false);
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleChordKeydown(event: KeyboardEvent) {
      if (typeof event.key !== 'string') return;
      if (event.defaultPrevented || event.isComposing) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (document.body.style.overflow === 'hidden') return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      const now = Date.now();

      if (key === 'g') {
        lastGKeyTimeRef.current = now;
        return;
      }

      if (now - lastGKeyTimeRef.current <= 1000) {
        if (key === 'h') {
          event.preventDefault();
          lastGKeyTimeRef.current = 0;
          navigate('/');
        } else if (key === 'w') {
          event.preventDefault();
          lastGKeyTimeRef.current = 0;
          navigate('/web3-demo');
        } else {
          lastGKeyTimeRef.current = 0;
        }
      }
    }

    window.addEventListener('keydown', handleChordKeydown);
    return () => window.removeEventListener('keydown', handleChordKeydown);
  }, [navigate]);

  const globalCommands = useMemo<readonly CommandItem[]>(() => {
    const actionGroup = t('command_palette.group_actions');
    const navGroup = t('command_palette.group_navigation');
    const componentGroup = t('command_palette.group_components');

    const quickActions: CommandItem[] = [
      {
        id: 'action-theme',
        title: t('command_palette.action_toggle_theme'),
        subtitle: t('command_palette.action_toggle_theme_sub'),
        group: actionGroup,
        icon:
          theme === 'dark' ? (
            <Sun className="h-4 w-4" strokeWidth={2.2} />
          ) : (
            <Moon className="h-4 w-4" strokeWidth={2.2} />
          ),
        keywords: ['theme', 'dark', 'light', 'giao dien', 'sang', 'toi'],
        action: toggleTheme,
      },
      {
        id: 'action-lang',
        title: t('command_palette.action_switch_lang'),
        subtitle: t('command_palette.action_switch_lang_sub'),
        group: actionGroup,
        icon: <Globe className="h-4 w-4" strokeWidth={2.2} />,
        keywords: ['language', 'vi', 'en', 'ngon ngu', 'i18n'],
        action: () => setLang(lang === 'vi' ? 'en' : 'vi'),
      },
    ];

    if (activeWallet) {
      quickActions.push({
        id: 'action-disconnect',
        title: t('command_palette.action_disconnect_wallet'),
        group: actionGroup,
        icon: <LogOut className="h-4 w-4" strokeWidth={2.2} />,
        keywords: ['wallet', 'disconnect', 'logout', 'ngat ket noi', 'vi'],
        action: () => disconnect(activeWallet),
      });
    }

    const navCommands: CommandItem[] = [
      {
        id: 'nav-home',
        title: t('nav.home'),
        subtitle: '/',
        group: navGroup,
        icon: <Home className="h-4 w-4" strokeWidth={2.2} />,
        shortcut: ['G', 'H'],
        keywords: ['home', 'catalog', 'trang chu'],
        action: () => navigate('/'),
      },
      {
        id: 'nav-web3-demo',
        title: t('nav.web3_demo'),
        subtitle: '/web3-demo',
        group: navGroup,
        icon: <Wallet className="h-4 w-4" strokeWidth={2.2} />,
        shortcut: ['G', 'W'],
        keywords: ['web3', 'wallet', 'demo', 'vi', 'metamask'],
        action: () => navigate('/web3-demo'),
      },
    ];

    const componentCommands: CommandItem[] = COMPONENT_CATALOG.filter(
      (item) => item.slug !== 'web3-demo',
    ).map((item) => ({
      id: `comp-${item.slug}`,
      title: item.title,
      subtitle: t(item.descKey),
      group: componentGroup,
      icon: <Layers className="h-4 w-4" strokeWidth={2.2} />,
      badge: t(`catalog.categories.${item.category}`),
      keywords: [...item.keywords, item.slug],
      action: () => navigate(item.route),
    }));

    return [...quickActions, ...navCommands, ...componentCommands];
  }, [activeWallet, disconnect, lang, navigate, setLang, t, theme, toggleTheme]);

  const currentPath = location.pathname;
  const componentSlug = currentPath.startsWith('/components/')
    ? currentPath.slice('/components/'.length).split('/')[0]
    : null;

  return (
    <div className="flex min-h-screen w-full max-w-full">
      <Sidebar
        currentPath={currentPath}
        onNavigate={navigate}
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Header onNavigate={navigate} onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="app-container flex-1 space-y-6 overflow-x-clip py-6 md:py-10">
          {!isThirdwebConfigured && (
            <Alert type="warning" variant="accent" title={t('env_warning.title')}>
              <p className="text-xs leading-relaxed opacity-90">
                {t('env_warning.description', { link: t('env_warning.dashboard_link') })}{' '}
                <a
                  href="https://thirdweb.com/dashboard"
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold underline"
                >
                  {t('env_warning.dashboard_link')}
                </a>
              </p>
            </Alert>
          )}

          {currentPath === '/web3-demo' || currentPath.startsWith('/web3-demo/') ? (
            <RouteErrorBoundary
              resetKey={currentPath}
              title={t('route_error.title')}
              description={t('route_error.description')}
              retryLabel={t('route_error.retry')}
              reloadLabel={t('route_error.reload')}
            >
              <Suspense fallback={<SkeletonLoader type="dashboard" />}>
                <Web3DemoPage onNavigate={navigate} />
              </Suspense>
            </RouteErrorBoundary>
          ) : componentSlug ? (
            <RouteErrorBoundary
              resetKey={currentPath}
              title={t('route_error.title')}
              description={t('route_error.description')}
              retryLabel={t('route_error.retry')}
              reloadLabel={t('route_error.reload')}
            >
              <Suspense fallback={<SkeletonLoader type="dashboard" />}>
                <ComponentDetailPage slug={componentSlug} onNavigate={navigate} />
              </Suspense>
            </RouteErrorBoundary>
          ) : (
            <HomePage search={location.search} onNavigate={navigate} />
          )}
        </main>
      </div>

      <CommandPalette
        items={globalCommands}
        useGlobalService
        enableGlobalShortcut
      />
    </div>
  );
}

export default App;
