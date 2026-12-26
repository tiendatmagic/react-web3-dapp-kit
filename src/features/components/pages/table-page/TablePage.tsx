import { useMemo, useState } from 'react';
import { Badge, Card, Pagination, Switch, Table, type TableColumn } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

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

export const tableDemoEntry: ComponentDemoEntry = {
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
};
