import { Sparkles } from 'lucide-react';
import { Button, Card, PageHeader, PageHeroBanner, SectionHeader } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function PageHeadersDemo() {
  return (
    <div className="space-y-5">
      <PageHeroBanner
        icon={<Sparkles className="h-5 w-5" />}
        eyebrow="Starter Kit"
        title="React Web3 Wallet"
        description="Modern starter kit with thirdweb v5, Tailwind CSS v4, and reusable UI components."
        actions={<Button size="sm" variant="secondary">Get Started</Button>}
        metrics={[
          { key: 'chains', label: 'EVM Chains', value: '7' },
          { key: 'components', label: 'Components', value: '52' },
        ]}
      />
      <Card className="space-y-6">
        <PageHeader
          title="Page Header"
          description="Dùng ở đầu các trang tính năng kèm cụm nút hành động bên phải."
          actions={<Button size="sm" variant="primary">Tạo mới</Button>}
        />
        <SectionHeader
          eyebrow="Overview"
          title="Section Header"
          description="Dùng để phân nhóm nội dung rõ ràng bên trong trang."
          actions={<Button size="sm" variant="outline">Xem tất cả</Button>}
        />
      </Card>
    </div>
  );
}

export const pageHeadersDemoEntry: ComponentDemoEntry = {
  fileName: 'PageHeadersDemo.tsx',
  Demo: PageHeadersDemo,
  code: `import { PageHeader, PageHeroBanner, SectionHeader } from '@/shared/components';

export function PageHeadersDemo() {
  return (
    <div className="space-y-6">
      <PageHeroBanner
        title="React Web3 Wallet"
        description="Starter kit with thirdweb v5 and Tailwind CSS v4."
        metrics={[{ key: 'chains', label: 'Chains', value: '7' }]}
      />
      <PageHeader title="Page Header" description="Top of feature route." />
      <SectionHeader eyebrow="Overview" title="Section Header" description="Logical group title." />
    </div>
  );
}`,
};
