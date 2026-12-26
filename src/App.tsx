import { useCallback, useEffect, useState } from 'react';
import { isThirdwebConfigured } from '@/core/config/thirdweb.config';
import { useI18n } from '@/core/contexts/i18n.context';
import { Alert } from '@/shared/components';
import { Header } from '@/shared/layout/Header';
import { Sidebar } from '@/shared/layout/Sidebar';
import { ComponentDetailPage } from '@/features/components/ComponentDetailPage';
import { HomePage } from '@/features/home/HomePage';
import { Web3DemoPage } from '@/features/web3-demo/Web3DemoPage';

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
  const { t } = useI18n();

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
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const currentPath = location.pathname;
  const componentSlug = currentPath.startsWith('/components/')
    ? currentPath.slice('/components/'.length).split('/')[0]
    : null;

  return (
    <div className="flex min-h-screen w-full max-w-full overflow-x-clip">
      <Sidebar
        currentPath={currentPath}
        onNavigate={navigate}
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Header onNavigate={navigate} onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="app-container flex-1 space-y-6 py-6 md:py-10">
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
            <Web3DemoPage onNavigate={navigate} />
          ) : componentSlug ? (
            <ComponentDetailPage slug={componentSlug} onNavigate={navigate} />
          ) : (
            <HomePage search={location.search} onNavigate={navigate} />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
