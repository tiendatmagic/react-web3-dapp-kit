import { useState } from 'react';
import { Activity, Layers, ShieldCheck, Wallet } from 'lucide-react';
import {
  Avatar,
  Badge,
  Card,
  CodeBlock,
  EmptyState,
  KeyValueList,
  StatCard,
  Table,
  Timeline,
  type TableColumn,
  type TimelineItem,
} from '@/shared/components';
import type { ComponentDemoEntry } from './types';

interface AssetRow {
  id: string;
  asset: string;
  network: string;
  balance: number;
  status: 'active' | 'pending';
}

const DEMO_ROWS: AssetRow[] = [
  { id: '1', asset: 'BNB', network: 'BSC Mainnet', balance: 2.45, status: 'active' },
  { id: '2', asset: 'USDT', network: 'BSC Mainnet', balance: 1520, status: 'active' },
  { id: '3', asset: 'ETH', network: 'Arbitrum One', balance: 0.85, status: 'active' },
  { id: '4', asset: 'AVAX', network: 'Avalanche', balance: 18.2, status: 'pending' },
];

function CardDemo() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Card>
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Default Card</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Clean flat surface with 1px hairline border and 12px max radius.
        </p>
      </Card>
      <Card className="border-primary/30">
        <h3 className="text-base font-extrabold text-primary">Highlighted Card</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Combine with Tailwind utility classes for custom accents.
        </p>
      </Card>
    </div>
  );
}

function BadgeDemo() {
  return (
    <Card className="flex flex-wrap items-center gap-2.5">
      <Badge variant="primary">Primary</Badge>
      <Badge variant="success">Confirmed</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="danger">Reverted</Badge>
      <Badge variant="info">Testnet</Badge>
      <Badge variant="neutral">Archived</Badge>
    </Card>
  );
}

function AvatarDemo() {
  return (
    <Card className="flex flex-wrap items-center gap-6">
      <Avatar name="React Web3" size="lg" status="online" />
      <Avatar name="Alice Nguyen" size="md" status="away" />
      <Avatar name="Bob Tran" size="md" shape="square" />
      <Avatar
        avatars={[
          { name: 'Alice' },
          { name: 'Bob' },
          { name: 'Carol' },
          { name: 'Dave' },
          { name: 'Eve' },
        ]}
        max={3}
      />
    </Card>
  );
}

function StatCardDemo() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard title="Total Balance" value="$24,850" icon={<Wallet className="h-5 w-5" />} />
      <StatCard title="Transactions" value="1,284" icon={<Activity className="h-5 w-5" />} />
      <StatCard title="Networks" value="7 EVM" icon={<Layers className="h-5 w-5" />} />
    </div>
  );
}

function KeyValueListDemo() {
  return (
    <Card className="max-w-lg">
      <KeyValueList
        items={[
          { label: 'Network', value: 'BSC Mainnet (56)' },
          { label: 'Token', value: 'USDT (BEP-20)' },
          { label: 'Gas Limit', value: '21,000' },
          { label: 'Status', value: 'Confirmed' },
        ]}
      />
    </Card>
  );
}

function TableDemo() {
  const [selected, setSelected] = useState<(string | number)[]>(['1']);
  const columns: TableColumn<AssetRow>[] = [
    {
      key: 'asset',
      label: 'Asset',
      sortable: true,
      render: (val) => <span className="font-extrabold text-slate-900 dark:text-white">{val}</span>,
    },
    { key: 'network', label: 'Network', sortable: true },
    {
      key: 'balance',
      label: 'Balance',
      sortable: true,
      align: 'right',
      render: (val) => <span className="font-mono font-bold tabular-nums">{String(val)}</span>,
    },
    {
      key: 'status',
      label: 'Status',
      render: (val) => (
        <Badge variant={val === 'active' ? 'success' : 'warning'}>
          {val === 'active' ? 'Active' : 'Pending'}
        </Badge>
      ),
    },
  ];
  return (
    <Card>
      <Table
        columns={columns}
        data={DEMO_ROWS}
        rowKey={(row) => row.id}
        selectable
        selectedKeys={selected}
        onSelectionChange={setSelected}
      />
    </Card>
  );
}

function TimelineDemo() {
  const items: TimelineItem[] = [
    { title: 'Wallet Connected', description: 'MetaMask linked on BSC Mainnet', time: '09:12', status: 'success' },
    { title: 'Approve USDT', description: 'Allowance granted for router contract', time: '09:14', status: 'primary', active: true },
    { title: 'Swap Confirmed', description: 'Waiting for block finality', time: 'Pending', status: 'neutral' },
  ];
  return (
    <Card className="max-w-lg">
      <Timeline items={items} />
    </Card>
  );
}

function CodeBlockDemo() {
  return (
    <CodeBlock
      fileName="example.ts"
      language="ts"
      code={`export function formatShortAddress(address: string): string {
  return \`\${address.slice(0, 6)}...\${address.slice(-4)}\`;
}`}
    />
  );
}

function EmptyStateDemo() {
  return (
    <Card>
      <EmptyState
        icon={<ShieldCheck className="h-6 w-6" strokeWidth={2} />}
        title="No Transactions Found"
        description="Connect your wallet or switch networks to load activity."
      />
    </Card>
  );
}

export const DATA_DEMOS: Record<string, ComponentDemoEntry> = {
  card: {
    fileName: 'CardDemo.tsx',
    Demo: CardDemo,
    code: `import { Card } from '@/shared/components';

export function CardDemo() {
  return (
    <Card>
      <h3 className="text-base font-extrabold">Default Card</h3>
      <p className="mt-1 text-sm text-slate-500">Clean surface with hairline border.</p>
    </Card>
  );
}`,
  },
  badge: {
    fileName: 'BadgeDemo.tsx',
    Demo: BadgeDemo,
    code: `import { Badge } from '@/shared/components';

export function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="primary">Primary</Badge>
      <Badge variant="success">Confirmed</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="danger">Reverted</Badge>
    </div>
  );
}`,
  },
  avatar: {
    fileName: 'AvatarDemo.tsx',
    Demo: AvatarDemo,
    code: `import { Avatar } from '@/shared/components';

export function AvatarDemo() {
  return (
    <div className="flex items-center gap-4">
      <Avatar name="React Web3" size="lg" status="online" />
      <Avatar avatars={[{ name: 'Alice' }, { name: 'Bob' }, { name: 'Carol' }]} max={2} />
    </div>
  );
}`,
  },
  'stat-card': {
    fileName: 'StatCardDemo.tsx',
    Demo: StatCardDemo,
    code: `import { Wallet } from 'lucide-react';
import { StatCard } from '@/shared/components';

export function StatCardDemo() {
  return (
    <StatCard
      title="Total Balance"
      value="$24,850"
      icon={<Wallet className="h-5 w-5" />}
    />
  );
}`,
  },
  'key-value-list': {
    fileName: 'KeyValueListDemo.tsx',
    Demo: KeyValueListDemo,
    code: `import { KeyValueList } from '@/shared/components';

export function KeyValueListDemo() {
  return (
    <KeyValueList
      items={[
        { label: 'Network', value: 'BSC Mainnet (56)' },
        { label: 'Token', value: 'USDT (BEP-20)' },
        { label: 'Gas Limit', value: '21,000' },
      ]}
    />
  );
}`,
  },
  table: {
    fileName: 'TableDemo.tsx',
    Demo: TableDemo,
    code: `import { useState } from 'react';
import { Table, type TableColumn } from '@/shared/components';

interface AssetRow {
  id: string;
  asset: string;
  balance: number;
}

export function TableDemo() {
  const [selected, setSelected] = useState<(string | number)[]>(['1']);
  const columns: TableColumn<AssetRow>[] = [
    { key: 'asset', label: 'Asset', sortable: true },
    { key: 'balance', label: 'Balance', sortable: true, align: 'right' },
  ];

  return (
    <Table
      columns={columns}
      data={[
        { id: '1', asset: 'BNB', balance: 2.45 },
        { id: '2', asset: 'USDT', balance: 1520 },
      ]}
      rowKey={(row) => row.id}
      selectable
      selectedKeys={selected}
      onSelectionChange={setSelected}
    />
  );
}`,
  },
  timeline: {
    fileName: 'TimelineDemo.tsx',
    Demo: TimelineDemo,
    code: `import { Timeline } from '@/shared/components';

export function TimelineDemo() {
  return (
    <Timeline
      items={[
        { title: 'Wallet Connected', description: 'BSC Mainnet', time: '09:12', status: 'success' },
        { title: 'Approve USDT', description: 'Pending signature', time: '09:14', status: 'primary', active: true },
      ]}
    />
  );
}`,
  },
  'code-block': {
    fileName: 'CodeBlockDemo.tsx',
    Demo: CodeBlockDemo,
    code: `import { CodeBlock } from '@/shared/components';

export function CodeBlockDemo() {
  return (
    <CodeBlock
      fileName="example.ts"
      language="ts"
      showCopyButton
      showLineNumbers
      code="export const hello = 'world';"
    />
  );
}`,
  },
  'empty-state': {
    fileName: 'EmptyStateDemo.tsx',
    Demo: EmptyStateDemo,
    code: `import { ShieldCheck } from 'lucide-react';
import { EmptyState } from '@/shared/components';

export function EmptyStateDemo() {
  return (
    <EmptyState
      icon={<ShieldCheck className="h-6 w-6" />}
      title="No Transactions Found"
      description="Connect your wallet to load activity."
    />
  );
}`,
  },
};
