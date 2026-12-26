import { Compass, Folder } from 'lucide-react';
import { Breadcrumb, Card } from '@/shared/components';
import type { ComponentDemoEntry, ComponentDemoProps } from '@/features/components/types';

function BreadcrumbDemo({ onNavigate }: ComponentDemoProps) {
  return (
    <div className="space-y-5">
      <Card className="space-y-2">
        <span className="form-label">Standard (SPA Navigate)</span>
        <Breadcrumb
          showHome
          onHomeClick={() => onNavigate('/')}
          items={[
            { label: 'Components', href: '/', onClick: () => onNavigate('/') },
            {
              label: 'Navigation',
              href: '/?category=navigation',
              onClick: () => onNavigate('/?category=navigation'),
            },
            { label: 'Breadcrumb' },
          ]}
        />
      </Card>

      <Card className="space-y-2">
        <span className="form-label">With Icons &amp; Hidden Home</span>
        <Breadcrumb
          showHome={false}
          items={[
            { label: 'Thư viện', icon: <Folder className="h-3.5 w-3.5" />, href: '/', onClick: () => onNavigate('/') },
            { label: 'Điều hướng', icon: <Compass className="h-3.5 w-3.5" />, href: '/?category=navigation', onClick: () => onNavigate('/?category=navigation') },
            { label: 'Chi tiết' },
          ]}
        />
      </Card>
    </div>
  );
}

export const breadcrumbDemoEntry: ComponentDemoEntry = {
  fileName: 'BreadcrumbDemo.tsx',
  Demo: BreadcrumbDemo,
  code: `import { Breadcrumb } from '@/shared/components';

export function BreadcrumbDemo() {
  return (
    <Breadcrumb
      showHome
      items={[
        { label: 'Components', href: '/' },
        { label: 'Breadcrumb' },
      ]}
    />
  );
}`,
};
