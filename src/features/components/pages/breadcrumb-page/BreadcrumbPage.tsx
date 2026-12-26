import { Layers, Wallet } from 'lucide-react';
import { Breadcrumb, Card } from '@/shared/components';
import type { ComponentDemoEntry, ComponentDemoProps } from '@/features/components/types';

function BreadcrumbDemo({ onNavigate }: ComponentDemoProps) {
  return (
    <div className="space-y-6">
      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Breadcrumb mặc định (Icons &amp; SPA Navigation)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Sử dụng onHomeClick và onClick để điều hướng mượt mà không tải lại trang.
          </p>
        </div>

        <Breadcrumb
          onHomeClick={() => onNavigate('/')}
          items={[
            { label: 'Components', icon: <Layers className="h-3.5 w-3.5" />, onClick: () => onNavigate('/') },
            { label: 'Web3', icon: <Wallet className="h-3.5 w-3.5" />, onClick: () => onNavigate('/web3-demo') },
            { label: 'Breadcrumb' },
          ]}
        />
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Ẩn nút Trang chủ (showHome=&#123;false&#125;)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Hữu ích khi đặt bên trong panel con hoặc modal đa bước.
          </p>
        </div>

        <Breadcrumb
          showHome={false}
          items={[
            { label: 'Settings', onClick: () => onNavigate('/') },
            { label: 'Networks', onClick: () => onNavigate('/') },
            { label: 'BNB Smart Chain' },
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
      onHomeClick={() => console.log('home')}
      items={[
        { label: 'Components', onClick: () => console.log('components') },
        { label: 'Navigation' },
        { label: 'Breadcrumb' },
      ]}
    />
  );
}`,
};
