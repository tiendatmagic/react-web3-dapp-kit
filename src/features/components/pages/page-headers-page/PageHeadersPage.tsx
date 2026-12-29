import { Layers } from 'lucide-react';
import {
  Button,
  Card,
  PageHeader,
  PageHeroBanner,
  SectionHeader,
} from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function PageHeadersDemo() {
  return (
    <div className="space-y-6">
      <PageHeroBanner
        title="React Web3 dApp Kit"
        description="Bộ khung giao diện đa chuỗi tích hợp sẵn nền shader AmbientShaderCanvas chuyển động mượt mà."
        metrics={[
          { key: 'components', label: 'Components', value: '61', sub: 'Dùng chung 100%' },
          { key: 'chains', label: 'EVM Chains', value: '7', sub: 'Mainnet & Testnet' },
          { key: 'languages', label: 'Languages', value: '2', sub: 'VI / EN Parity' },
        ]}
        actions={<Button variant="primary" size="sm">Bắt đầu ngay</Button>}
      />

      <Card className="space-y-6">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            PageHeader &amp; SectionHeader
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            PageHeader hỗ trợ icon, stackUntil và cụm hành động; SectionHeader dùng phân tách các nhóm nội dung trong trang.
          </p>
        </div>

        <PageHeader
          icon={<Layers className="h-5 w-5" strokeWidth={2} />}
          title="Quản lý danh mục"
          description="Theo dõi số dư token và lịch sử giao dịch theo thời gian thực."
          stackUntil="md"
          actions={
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Xuất CSV</Button>
              <Button variant="primary" size="sm">Nạp thêm</Button>
            </div>
          }
        />

        <div className="rounded-xl border border-slate-200/60 bg-slate-50/60 p-4 dark:border-slate-800/60 dark:bg-slate-950/30">
          <SectionHeader
            eyebrow="Overview"
            title="Hoạt động gần đây"
            description="Tổng hợp các giao dịch trong 30 ngày qua."
            actions={<Button variant="outline" size="sm">Xem tất cả</Button>}
          />
        </div>
      </Card>
    </div>
  );
}

export const pageHeadersDemoEntry: ComponentDemoEntry = {
  fileName: 'PageHeadersDemo.tsx',
  Demo: PageHeadersDemo,
  code: `import { Layers } from 'lucide-react';
import { Button, PageHeader, PageHeroBanner, SectionHeader } from '@/shared/components';

export function PageHeadersDemo() {
  return (
    <div className="space-y-6">
      <PageHeroBanner
        title="React Web3 dApp Kit"
        description="Nền shader AmbientShaderCanvas chuyển động mượt mà."
        metrics={[{ key: 'chains', label: 'EVM Chains', value: '7', sub: 'Mainnet & Testnet' }]}
      />
      <PageHeader
        icon={<Layers className="h-5 w-5" />}
        title="Quản lý danh mục"
        description="Theo dõi số dư token."
        stackUntil="md"
        actions={<Button variant="primary" size="sm">Nạp thêm</Button>}
      />
      <SectionHeader eyebrow="Overview" title="Hoạt động gần đây" />
    </div>
  );
}`,
};
