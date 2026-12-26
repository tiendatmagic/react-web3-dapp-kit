import { useMemo, useState } from 'react';
import { FilterX } from 'lucide-react';
import {
  Badge,
  Card,
  Pagination,
  SearchInput,
  Select,
  Switch,
  Table,
  type TableColumn,
} from '@/shared/components';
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
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [hoverable, setHoverable] = useState(true);
  const [forceEmpty, setForceEmpty] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(4);

  const filteredRows = useMemo(() => {
    if (forceEmpty) return [];
    const q = search.trim().toLowerCase();
    return DEMO_ROWS.filter((row) => {
      const matchStatus = statusFilter === 'all' || row.status === statusFilter;
      const matchQuery =
        !q ||
        row.asset.toLowerCase().includes(q) ||
        row.network.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [forceEmpty, search, statusFilter]);

  const visibleRows = useMemo(() => {
    const start = (page - 1) * perPage;
    return filteredRows.slice(start, start + perPage);
  }, [filteredRows, page, perPage]);

  const isFilteredEmpty = !forceEmpty && filteredRows.length === 0;

  const columns: TableColumn<AssetRow>[] = [
    {
      key: 'asset',
      label: 'Asset',
      sortable: true,
      headerClassName: 'w-32',
      render: (val) => <span className="font-extrabold text-slate-900 dark:text-white">{val}</span>,
    },
    { key: 'network', label: 'Network', sortable: true },
    {
      key: 'balance',
      label: 'Balance',
      sortable: true,
      align: 'right',
      cellClassName: 'font-mono font-bold tabular-nums',
      render: (val) => Number(val).toLocaleString('en-US', { maximumFractionDigits: 4 }),
    },
    {
      key: 'status',
      label: 'Status',
      align: 'center',
      render: (val) => (
        <Badge variant={val === 'active' ? 'success' : 'warning'} size="sm">
          {val === 'active' ? 'Active' : 'Pending'}
        </Badge>
      ),
    },
  ];

  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Data Table (Search, Filter, Sort, Selection &amp; Pagination)
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Kết hợp SearchInput, Select lọc trạng thái, hoverable, align=&quot;center&quot;, emptyTitle/emptyIcon tùy biến.
        </p>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-wrap items-end gap-3">
          <div className="w-56">
            <SearchInput
              size="sm"
              placeholder="Tìm asset hoặc mạng..."
              value={search}
              onChange={(val) => {
                setSearch(val);
                setPage(1);
              }}
            />
          </div>
          <div className="w-40">
            <Select
              options={[
                { label: 'Tất cả trạng thái', value: 'all' },
                { label: 'Active', value: 'active' },
                { label: 'Pending', value: 'pending' },
              ]}
              value={statusFilter}
              onChange={(val) => {
                setStatusFilter(String(val));
                setPage(1);
              }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Switch checked={hoverable} onChange={setHoverable} type="inline" label="Hoverable" />
          <Switch checked={loading} onChange={setLoading} type="inline" label="Loading" />
          <Switch checked={forceEmpty} onChange={setForceEmpty} type="inline" label="Empty" />
        </div>
      </div>

      <Table
        columns={columns}
        data={visibleRows}
        rowKey={(row) => row.id}
        loading={loading}
        hoverable={hoverable}
        selectable
        selectedKeys={selected}
        onSelectionChange={setSelected}
        emptyIcon={isFilteredEmpty ? <FilterX className="h-6 w-6" strokeWidth={1.8} /> : undefined}
        emptyTitle={isFilteredEmpty ? 'Không tìm thấy tài sản khớp bộ lọc' : 'Chưa có dữ liệu tài sản'}
        emptyDescription={
          isFilteredEmpty
            ? 'Thử xóa từ khóa tìm kiếm hoặc chọn lại trạng thái Tất cả.'
            : 'Danh sách tài sản trên ví của bạn hiện đang trống.'
        }
      />

      {filteredRows.length > 0 && (
        <Pagination
          variant="table"
          currentPage={page}
          itemsPerPage={perPage}
          totalItems={filteredRows.length}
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
      hoverable
      selectable
      selectedKeys={selected}
      onSelectionChange={setSelected}
      emptyTitle="Không có dữ liệu"
    />
  );
}`,
};
