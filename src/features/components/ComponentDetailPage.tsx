import { useEffect, useState } from 'react';
import { AlertTriangle, ArrowLeft, RefreshCw, Search } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { Button, Card, EmptyState, SkeletonLoader } from '@/shared/components';
import { ComponentDocShell } from './ComponentDocShell';
import { DEMO_LOADERS } from './pages';
import type { ComponentDemoEntry } from './types';

interface ComponentDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

const demoCache = new Map<string, ComponentDemoEntry>();

export function ComponentDetailPage({ slug, onNavigate }: ComponentDetailPageProps) {
  const { t } = useI18n();
  const loader = DEMO_LOADERS[slug];
  const cached = demoCache.get(slug);

  const [retryKey, setRetryKey] = useState(0);
  const [loaded, setLoaded] = useState<{
    slug: string;
    attempt: number;
    entry: ComponentDemoEntry | null;
  } | null>(() => (cached ? { slug, attempt: 0, entry: cached } : null));

  useEffect(() => {
    if (!loader) return;

    const existing = demoCache.get(slug);
    if (existing) {
      setLoaded({ slug, attempt: retryKey, entry: existing });
      return;
    }

    let cancelled = false;
    loader()
      .then((entry) => {
        demoCache.set(slug, entry);
        if (!cancelled) {
          setLoaded({ slug, attempt: retryKey, entry });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoaded({ slug, attempt: retryKey, entry: null });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [loader, retryKey, slug]);

  if (!loader) {
    return (
      <Card className="mx-auto max-w-xl py-10">
        <EmptyState
          icon={<Search className="h-6 w-6" strokeWidth={2} />}
          title={t('catalog.not_found_title')}
          description={t('catalog.not_found_desc')}
        >
          <Button variant="secondary" size="sm" onClick={() => onNavigate('/')}>
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.2} />
            {t('catalog.back_to_catalog')}
          </Button>
        </EmptyState>
      </Card>
    );
  }

  if (loaded?.slug === slug && loaded.attempt === retryKey && loaded.entry === null) {
    return (
      <Card className="mx-auto max-w-xl py-10">
        <EmptyState
          icon={<AlertTriangle className="h-6 w-6 text-rose-500" strokeWidth={2} />}
          title={t('route_error.title')}
          description={t('route_error.description')}
        >
          <Button
            variant="outline"
            size="sm"
            onClick={() => setRetryKey((prev) => prev + 1)}
          >
            <RefreshCw className="h-3.5 w-3.5" strokeWidth={2.2} />
            {t('route_error.retry')}
          </Button>
          <Button variant="primary" size="sm" onClick={() => window.location.reload()}>
            {t('route_error.reload')}
          </Button>
        </EmptyState>
      </Card>
    );
  }

  const activeEntry = cached ?? (loaded?.slug === slug ? loaded.entry : null);

  if (!activeEntry) {
    return <SkeletonLoader type="dashboard" />;
  }

  const { Demo, code, fileName } = activeEntry;

  return (
    <ComponentDocShell
      key={slug}
      slug={slug}
      demoCode={code}
      demoFileName={fileName}
      onNavigate={onNavigate}
    >
      <Demo onNavigate={onNavigate} />
    </ComponentDocShell>
  );
}
