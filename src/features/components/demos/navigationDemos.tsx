import { useState } from 'react';
import { Activity, Coins, Compass, Folder, LayoutGrid } from 'lucide-react';
import {
  Breadcrumb,
  Card,
  CopyToClipboard,
  Pagination,
  TabGroup,
} from '@/shared/components';
import type { ComponentDemoEntry, ComponentDemoProps } from './types';

function TabGroupDemo() {
  const [tab, setTab] = useState('overview');
  const [sizeTab, setSizeTab] = useState('sm');
  const [flexTab, setFlexTab] = useState('assets');

  return (
    <div className="space-y-6">
      <Card className="space-y-4">
        <span className="form-label">Icons &amp; Badges</span>
        <div className="w-fit overflow-x-auto">
          <TabGroup
            value={tab}
            onChange={setTab}
            options={[
              { value: 'overview', label: 'Overview', icon: <LayoutGrid className="h-3.5 w-3.5" />, badge: 4 },
              { value: 'tokens', label: 'Tokens', icon: <Coins className="h-3.5 w-3.5" />, badge: 12 },
              { value: 'activity', label: 'Activity', icon: <Activity className="h-3.5 w-3.5" /> },
            ]}
          />
        </div>
        <p className="font-mono text-xs text-slate-400">activeTab = &quot;{tab}&quot;</p>
      </Card>

      <Card className="space-y-4">
        <span className="form-label">Sizes (sm · md · lg)</span>
        <div className="flex flex-col items-start gap-3">
          {(['sm', 'md', 'lg'] as const).map((sz) => (
            <div key={sz} className="w-fit">
              <TabGroup
                size={sz}
                value={sizeTab}
                onChange={setSizeTab}
                options={[
                  { value: 'sm', label: 'Small' },
                  { value: 'md', label: 'Medium' },
                  { value: 'lg', label: 'Large' },
                ]}
              />
            </div>
          ))}
        </div>
      </Card>

      <Card className="space-y-3">
        <span className="form-label">Full Width (flex)</span>
        <TabGroup
          flex
          value={flexTab}
          onChange={setFlexTab}
          options={[
            { value: 'assets', label: 'Tài sản' },
            { value: 'nfts', label: 'NFTs' },
            { value: 'history', label: 'Lịch sử' },
          ]}
        />
      </Card>
    </div>
  );
}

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

function PaginationDemo() {
  const [page, setPage] = useState(2);
  const [perPage, setPerPage] = useState(10);
  return (
    <div className="space-y-6">
      <Card className="space-y-3">
        <span className="form-label">Default Variant</span>
        <Pagination
          currentPage={page}
          itemsPerPage={perPage}
          totalItems={76}
          onPageChange={setPage}
        />
      </Card>

      <Card className="space-y-3">
        <span className="form-label">Table Footer Variant</span>
        <Pagination
          variant="table"
          currentPage={page}
          itemsPerPage={perPage}
          totalItems={76}
          selectedCount={3}
          onPageChange={setPage}
          onItemsPerPageChange={(next) => {
            setPerPage(next);
            setPage(1);
          }}
        />
      </Card>
    </div>
  );
}

function CopyToClipboardDemo() {
  const address = '0x71C7656EC7ab88b098defB751B7401B5f6d8976F';
  const txHash = '0x8a4f92c1e6b3d4a5f7890123456789abcdef0123456789abcdef0123456792c1';

  return (
    <Card className="space-y-5">
      <div className="space-y-2">
        <span className="form-label">Địa chỉ ví &amp; Kích cỡ nút (sm · md · lg)</span>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200/70 px-3 py-2 font-mono text-xs dark:border-slate-800">
            <span className="truncate max-w-[200px] sm:max-w-none">{address}</span>
            <CopyToClipboard text={address} size="sm" />
          </div>
          <CopyToClipboard text={address} size="md" label="Sao chép ví" />
          <CopyToClipboard text={txHash} size="lg" label="Sao chép Tx Hash" />
        </div>
      </div>
    </Card>
  );
}

export const NAVIGATION_DEMOS: Record<string, ComponentDemoEntry> = {
  'tab-group': {
    fileName: 'TabGroupDemo.tsx',
    Demo: TabGroupDemo,
    code: `import { useState } from 'react';
import { TabGroup } from '@/shared/components';

export function TabGroupDemo() {
  const [tab, setTab] = useState('overview');

  return (
    <TabGroup
      value={tab}
      onChange={setTab}
      options={[
        { value: 'overview', label: 'Overview', badge: 4 },
        { value: 'tokens', label: 'Tokens', badge: 12 },
        { value: 'activity', label: 'Activity' },
      ]}
    />
  );
}`,
  },
  breadcrumb: {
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
  },
  pagination: {
    fileName: 'PaginationDemo.tsx',
    Demo: PaginationDemo,
    code: `import { useState } from 'react';
import { Pagination } from '@/shared/components';

export function PaginationDemo() {
  const [page, setPage] = useState(1);

  return (
    <Pagination
      currentPage={page}
      itemsPerPage={10}
      totalItems={80}
      onPageChange={setPage}
    />
  );
}`,
  },
  'copy-to-clipboard': {
    fileName: 'CopyToClipboardDemo.tsx',
    Demo: CopyToClipboardDemo,
    code: `import { CopyToClipboard } from '@/shared/components';

export function CopyToClipboardDemo() {
  return <CopyToClipboard text="0x71C7656EC7ab88b098defB751B7401B5f6d8976F" label="Copy" />;
}`,
  },
};
