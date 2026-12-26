import { useState } from 'react';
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
  return (
    <Card className="space-y-4">
      <div className="w-fit">
        <TabGroup
          value={tab}
          onChange={setTab}
          options={[
            { value: 'overview', label: 'Overview', badge: 4 },
            { value: 'tokens', label: 'Tokens', badge: 12 },
            { value: 'activity', label: 'Activity' },
          ]}
        />
      </div>
      <p className="font-mono text-xs text-slate-500">Active tab: {tab}</p>
    </Card>
  );
}

function BreadcrumbDemo({ onNavigate }: ComponentDemoProps) {
  return (
    <Card>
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
  );
}

function PaginationDemo() {
  const [page, setPage] = useState(2);
  const [perPage, setPerPage] = useState(10);
  return (
    <Card className="space-y-6">
      <Pagination
        currentPage={page}
        itemsPerPage={perPage}
        totalItems={76}
        onPageChange={setPage}
      />
      <Pagination
        variant="table"
        currentPage={page}
        itemsPerPage={perPage}
        totalItems={76}
        onPageChange={setPage}
        onItemsPerPageChange={(next) => {
          setPerPage(next);
          setPage(1);
        }}
      />
    </Card>
  );
}

function CopyToClipboardDemo() {
  return (
    <Card className="flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2 rounded-xl border border-slate-200/70 px-3 py-2 font-mono text-xs dark:border-slate-800">
        <span>0x71C7656EC7ab88b098defB751B7401B5f6d8976F</span>
        <CopyToClipboard text="0x71C7656EC7ab88b098defB751B7401B5f6d8976F" />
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
  return <CopyToClipboard text="0x71C7656EC7ab88b098defB751B7401B5f6d8976F" />;
}`,
  },
};
