import { useMemo, useState } from 'react';
import { Activity, BadgeCheck, Layers, ShieldCheck, User, Wallet } from 'lucide-react';
import { useToast } from '@/core/contexts/toast.context';
import {
  Avatar,
  Badge,
  Button,
  Card,
  CodeBlock,
  CopyToClipboard,
  EmptyState,
  KeyValueList,
  Pagination,
  StatCard,
  Switch,
  TabGroup,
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
  { id: '5', asset: 'USDC', network: 'Ethereum', balance: 940.5, status: 'active' },
  { id: '6', asset: 'tBNB', network: 'BSC Testnet', balance: 1.15, status: 'pending' },
];

function CardDemo() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <Card>
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Default Card</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Bề mặt phẳng sạch sẽ với viền mảnh 1px và bo góc tối đa 12px.
        </p>
      </Card>
      <Card className="border-primary/35">
        <h3 className="text-base font-extrabold text-primary">Accent Card</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Tùy biến viền nhấn màu thương hiệu để làm nổi bật nội dung quan trọng.
        </p>
      </Card>
      <Card className="flex flex-col justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            Wallet Summary
          </span>
          <h3 className="mt-1 text-lg font-black text-slate-900 dark:text-white">$24,850.00</h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Cập nhật từ 7 mạng EVM.
          </p>
        </div>
        <div className="flex justify-end gap-2">
          <Button size="sm" variant="outline">Chi tiết</Button>
          <Button size="sm" variant="primary">Gửi</Button>
        </div>
      </Card>
    </div>
  );
}

function BadgeDemo() {
  return (
    <Card className="space-y-5">
      <h4 className="flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
        <BadgeCheck className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
        Badges &amp; Status Tags
      </h4>

      <div className="space-y-2">
        <span className="form-label">Variants</span>
        <div className="flex flex-wrap gap-2 pt-1">
          <Badge variant="primary">Primary</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="success" pulse>Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="neutral">Neutral</Badge>
          <Badge variant="ultra" interactive>Ultra</Badge>
        </div>
      </div>

      <div className="space-y-2">
        <span className="form-label">Sizes</span>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Badge variant="primary" size="sm">Small</Badge>
          <Badge variant="primary" size="md">Medium</Badge>
          <Badge variant="primary" size="lg">Large</Badge>
        </div>
      </div>

      <div className="space-y-2">
        <span className="form-label">Rounded</span>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Badge variant="info" rounded="sm">sm</Badge>
          <Badge variant="info" rounded="md">md</Badge>
          <Badge variant="info" rounded="lg">lg</Badge>
          <Badge variant="info" rounded="xl">xl</Badge>
          <Badge variant="info" rounded="full">full</Badge>
        </div>
      </div>
    </Card>
  );
}

function AvatarDemo() {
  const stack = [
    { name: 'Satoshi Nakamoto', status: 'online' as const },
    { name: 'Vitalik Buterin', status: 'busy' as const },
    { name: 'Elena Rostova', status: 'away' as const },
    { name: 'Marcus Vance', status: 'online' as const },
    { name: 'Alice Nguyen', status: 'offline' as const },
    { name: 'Bob Tran', status: 'online' as const },
  ];

  return (
    <Card className="space-y-6">
      <div>
        <h4 className="mb-1 flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
          <User className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
          Avatar &amp; Avatar Group Stack
        </h4>
        <p className="text-xs text-slate-400 dark:text-slate-500">
          Rê chuột để xem hiệu ứng spring motion 500ms chống giật biên.
        </p>
      </div>

      <div className="space-y-4">
        <span className="form-label">Single Avatar (5 kích cỡ &amp; 4 trạng thái)</span>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
          <Avatar size="xs" name="Satoshi Nakamoto" status="online" />
          <Avatar size="sm" name="Vitalik Buterin" status="busy" />
          <Avatar size="md" name="Elena Rostova" status="away" />
          <Avatar size="lg" name="React Web3" status="online" />
          <Avatar size="xl" name="Marcus Vance" status="offline" />
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <Avatar size="xs" shape="square" name="Satoshi Nakamoto" status="online" />
          <Avatar size="sm" shape="square" name="Vitalik Buterin" status="busy" />
          <Avatar size="md" shape="square" name="Elena Rostova" status="away" />
          <Avatar size="lg" shape="square" name="React Web3" status="online" />
          <Avatar size="xl" shape="square" name="Marcus Vance" status="offline" />
        </div>
      </div>

      <div className="space-y-3">
        <span className="form-label">Avatar Group Stack</span>
        <div className="flex flex-col gap-3 pt-1">
          <Avatar avatars={stack} max={4} size="md" />
          <Avatar avatars={stack} max={3} size="lg" shape="square" showStatusInStack />
        </div>
      </div>
    </Card>
  );
}

function StatCardDemo() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Total Balance"
        value="$24,850"
        icon={<Wallet className="h-5 w-5" />}
        changeValue="+12.4%"
        changeType="increase"
        subtitle="So với tuần trước"
      />
      <StatCard
        title="Transactions"
        value="1,284"
        icon={<Activity className="h-5 w-5" />}
        changeValue="+84"
        changeType="increase"
        subtitle="Trong 30 ngày qua"
        iconBgGradient="from-sky-500 to-cyan-500"
      />
      <StatCard
        title="Gas Spent"
        value="0.142 BNB"
        icon={<Layers className="h-5 w-5" />}
        changeValue="-3.1%"
        changeType="decrease"
        subtitle="Tiết kiệm hơn tháng trước"
        iconBgGradient="from-amber-500 to-orange-500"
      />
      <StatCard
        title="Networks"
        value="7 EVM"
        icon={<ShieldCheck className="h-5 w-5" />}
        changeValue="Stable"
        changeType="neutral"
        subtitle="4 Mainnet · 3 Testnet"
        iconBgGradient="from-emerald-500 to-teal-500"
      />
    </div>
  );
}

function KeyValueListDemo() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-3">
        <span className="form-label">Transaction Receipt</span>
        <KeyValueList
          items={[
            {
              label: 'Tx Hash',
              value: (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                  0x8a4f...92c1
                  <CopyToClipboard text="0x8a4f92c1000000000000000000000000000092c1" size="sm" />
                </span>
              ),
            },
            { label: 'Network', value: 'BSC Mainnet (56)' },
            { label: 'Amount', value: '250.00 USDT' },
            { label: 'Status', value: <Badge variant="success" pulse>Confirmed</Badge> },
          ]}
        />
      </Card>
      <Card className="space-y-3">
        <span className="form-label">Wallet Metadata</span>
        <KeyValueList
          items={[
            { label: 'Connector', value: 'MetaMask (EIP-6963)' },
            { label: 'Token Standard', value: 'BEP-20 / ERC-20' },
            { label: 'Gas Limit', value: '21,000' },
            { label: 'Confirmations', value: '12 blocks' },
          ]}
        />
      </Card>
    </div>
  );
}

function TableDemo() {
  const [selected, setSelected] = useState<(string | number)[]>(['1']);
  const [loading, setLoading] = useState(false);
  const [empty, setEmpty] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(4);

  const visibleRows = useMemo(() => {
    if (empty) return [];
    const start = (page - 1) * perPage;
    return DEMO_ROWS.slice(start, start + perPage);
  }, [empty, page, perPage]);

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
      render: (val) => (
        <span className="font-mono font-bold tabular-nums">
          {Number(val).toLocaleString('en-US', { maximumFractionDigits: 4 })}
        </span>
      ),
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
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-5">
          <Switch checked={loading} onChange={setLoading} type="inline" label="Loading" />
          <Switch checked={empty} onChange={setEmpty} type="inline" label="Empty state" />
        </div>
        <span className="font-mono text-xs text-slate-400">
          selected = {selected.length}
        </span>
      </div>

      <Table
        columns={columns}
        data={visibleRows}
        rowKey={(row) => row.id}
        loading={loading}
        selectable
        selectedKeys={selected}
        onSelectionChange={setSelected}
      />

      {!empty && (
        <Pagination
          variant="table"
          currentPage={page}
          itemsPerPage={perPage}
          totalItems={DEMO_ROWS.length}
          selectedCount={selected.length}
          perPageOptions={[4, 6, 10]}
          onPageChange={setPage}
          onItemsPerPageChange={(next) => {
            setPerPage(next);
            setPage(1);
          }}
        />
      )}
    </Card>
  );
}

function TimelineDemo() {
  const { showToast } = useToast();
  const [mode, setMode] = useState<'left' | 'right' | 'alternate'>('left');

  const items: TimelineItem[] = [
    {
      id: 1,
      title: 'Wallet Connected',
      description: 'MetaMask đã liên kết trên mạng BSC Mainnet.',
      time: '09:12',
      badge: 'Done',
      badgeVariant: 'success',
      status: 'success',
    },
    {
      id: 2,
      title: 'Approve USDT',
      description: 'Đang chờ xác nhận hạn mức chi tiêu cho contract.',
      time: '09:14',
      badge: 'In Progress',
      badgeVariant: 'primary',
      status: 'primary',
      active: true,
    },
    {
      id: 3,
      title: 'Swap Confirmed',
      description: 'Chờ block finality và cập nhật số dư ví.',
      time: 'Pending',
      status: 'neutral',
    },
  ];

  const compactItems: TimelineItem[] = [
    { title: 'Block #41820411', time: '2 phút trước', status: 'success' },
    { title: 'Signature Verified', time: '5 phút trước', status: 'info' },
    { title: 'Session Created', time: '12 phút trước', status: 'neutral' },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <Card className="space-y-6 lg:col-span-2">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-extrabold text-slate-800 dark:text-white">
              Luồng giao dịch Web3
            </h3>
            <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Chuyển chế độ hiển thị trái, phải hoặc xen kẽ.
            </p>
          </div>
          <div className="w-fit">
            <TabGroup
              size="sm"
              value={mode}
              onChange={(val) => setMode(val)}
              options={[
                { value: 'left', label: 'Left' },
                { value: 'right', label: 'Right' },
                { value: 'alternate', label: 'Alternate' },
              ]}
            />
          </div>
        </div>

        <Timeline
          items={items}
          mode={mode}
          pending
          pendingText="Đang lắng nghe xác nhận từ blockchain..."
          onItemClick={(item) => showToast(`Selected: ${item.title}`, 'info')}
        />
      </Card>

      <Card className="space-y-5">
        <div>
          <h3 className="text-base font-extrabold text-slate-800 dark:text-white">
            Compact Timeline
          </h3>
          <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Phiên bản thu gọn cho sidebar hoặc activity log.
          </p>
        </div>
        <Timeline items={compactItems} size="sm" />
      </Card>
    </div>
  );
}

function CodeBlockDemo() {
  return (
    <div className="space-y-6">
      <CodeBlock
        files={[
          {
            name: 'format.ts',
            language: 'ts',
            highlightLines: [2],
            code: `export function formatShortAddress(address: string): string {
  return \`\${address.slice(0, 6)}...\${address.slice(-4)}\`;
}`,
          },
          {
            name: 'WalletBadge.tsx',
            language: 'tsx',
            code: `import { Badge } from '@/shared/components';

export function WalletBadge({ address }: { address: string }) {
  return <Badge variant="primary">{address}</Badge>;
}`,
          },
        ]}
      />

      <CodeBlock
        fileName="collapsible.ts"
        language="ts"
        collapsible
        code={`export const SUPPORTED_CHAIN_IDS = [
  1,
  56,
  97,
  42161,
  43113,
  43114,
  421614,
] as const;

export function isSupportedChain(id: number): boolean {
  return SUPPORTED_CHAIN_IDS.includes(id as (typeof SUPPORTED_CHAIN_IDS)[number]);
}`}
      />
    </div>
  );
}

function EmptyStateDemo() {
  const { showToast } = useToast();
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <Card>
        <EmptyState
          icon={<ShieldCheck className="h-6 w-6" strokeWidth={2} />}
          title="Chưa có giao dịch nào"
          description="Kết nối ví hoặc chuyển mạng để xem lịch sử hoạt động."
        >
          <Button variant="secondary" size="sm" onClick={() => showToast('Đang tải dữ liệu...', 'info')}>
            Tải lại
          </Button>
        </EmptyState>
      </Card>
      <Card>
        <EmptyState
          size="sm"
          icon={<Layers className="h-5 w-5" strokeWidth={2} />}
          title="Danh sách trống (Compact)"
          description="Biến thể nhỏ gọn dùng trong modal hoặc drawer."
        />
      </Card>
    </div>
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
      <Badge variant="success" pulse>Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="danger">Danger</Badge>
      <Badge variant="ultra" interactive>Ultra</Badge>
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
    <div className="space-y-4">
      <Avatar name="React Web3" size="lg" status="online" />
      <Avatar
        avatars={[{ name: 'Alice' }, { name: 'Bob' }, { name: 'Carol' }, { name: 'Dave' }]}
        max={3}
        size="md"
      />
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
      changeValue="+12.4%"
      changeType="increase"
      subtitle="vs last week"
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
      mode="left"
      pending
      pendingText="Waiting for confirmation..."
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
      collapsible
      code="export const hello = 'world';"
    />
  );
}`,
  },
  'empty-state': {
    fileName: 'EmptyStateDemo.tsx',
    Demo: EmptyStateDemo,
    code: `import { ShieldCheck } from 'lucide-react';
import { Button, EmptyState } from '@/shared/components';

export function EmptyStateDemo() {
  return (
    <EmptyState
      icon={<ShieldCheck className="h-6 w-6" />}
      title="No Transactions Found"
      description="Connect your wallet to load activity."
    >
      <Button variant="secondary" size="sm">Reload</Button>
    </EmptyState>
  );
}`,
  },
};
