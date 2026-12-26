import { useCallback, useEffect, useState } from 'react';
import { isThirdwebConfigured } from '@/core/config/thirdweb.config';
import { useI18n } from '@/core/contexts/i18n.context';
import { Alert } from '@/shared/components';
import { Footer } from '@/shared/layout/Footer';
import { Header, type AppRoute } from '@/shared/layout/Header';
import { ComponentsPage } from '@/features/components/ComponentsPage';
import { HomePage } from '@/features/home/HomePage';
import { Web3DemoPage } from '@/features/web3-demo/Web3DemoPage';

const ROUTE_PATHS: Record<AppRoute, string> = {
  home: '/',
  'web3-demo': '/web3-demo',
  components: '/components',
};

function normalizePathname(pathname: string): string {
  return pathname.toLowerCase().replace(/\/+$/, '') || '/';
}

function getRouteFromLocation(): AppRoute {
  const path = normalizePathname(window.location.pathname);
  if (path === '/web3-demo' || path.startsWith('/web3-demo/')) return 'web3-demo';
  if (path === '/components' || path.startsWith('/components/')) return 'components';
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(getRouteFromLocation);
  const { t } = useI18n();

  const navigate = useCallback((nextRoute: AppRoute) => {
    const targetPath = ROUTE_PATHS[nextRoute];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ route: nextRoute }, '', targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const currentPath = normalizePathname(window.location.pathname);
    if (
      currentPath !== '/' &&
      !currentPath.startsWith('/web3-demo') &&
      !currentPath.startsWith('/components')
    ) {
      window.history.replaceState({ route: 'home' }, '', '/');
    }
    function handlePopState() {
      setRoute(getRouteFromLocation());
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header currentRoute={route} onNavigate={navigate} />

      <main className="app-container flex-1 space-y-6 py-6 sm:py-8">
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

        {route === 'web3-demo' ? (
          <Web3DemoPage onNavigate={navigate} />
        ) : route === 'components' ? (
          <ComponentsPage onNavigate={navigate} />
        ) : (
          <HomePage onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
