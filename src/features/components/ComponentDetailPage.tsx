import { ArrowLeft, Search } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { Button, Card, EmptyState } from '@/shared/components';
import { ComponentDocShell } from './ComponentDocShell';
import { DEMO_REGISTRY } from './pages';

interface ComponentDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ComponentDetailPage({ slug, onNavigate }: ComponentDetailPageProps) {
  const { t } = useI18n();
  const entry = DEMO_REGISTRY[slug];

  if (!entry) {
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

  const { Demo, code, fileName } = entry;

  return (
    <ComponentDocShell
      slug={slug}
      demoCode={code}
      demoFileName={fileName}
      onNavigate={onNavigate}
    >
      <Demo onNavigate={onNavigate} />
    </ComponentDocShell>
  );
}
