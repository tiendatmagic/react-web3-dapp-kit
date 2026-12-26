import { useMemo, useState } from 'react';
import { Button, Card, Checkbox, Pagination, Slider } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function PaginationDemo() {
  const [totalItems, setTotalItems] = useState(124);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [page, setPage] = useState(1);

  const [customPage, setCustomPage] = useState(1);
  const [customSize, setCustomSize] = useState(6);

  const [tablePage, setTablePage] = useState(1);
  const [tableSize, setTableSize] = useState(5);
  const [selectedIds, setSelectedIds] = useState<number[]>([1, 3]);

  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const safePage = Math.min(page, totalPages);
  const sliceStart = (safePage - 1) * itemsPerPage + 1;
  const sliceEnd = Math.min(totalItems, safePage * itemsPerPage);

  const sampleRows = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i + 1,
        label: `Giao dịch #${1001 + i}`,
        amount: `${((i + 1) * 1.25).toFixed(2)} BNB`,
      })),
    [],
  );

  const visibleRows = sampleRows.slice((tablePage - 1) * tableSize, tablePage * tableSize);
  const allVisibleSelected = visibleRows.length > 0 && visibleRows.every((r) => selectedIds.includes(r.id));

  function toggleRow(id: number) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function toggleAllVisible() {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleRows.some((r) => r.id === id)));
    } else {
      const merged = new Set([...selectedIds, ...visibleRows.map((r) => r.id)]);
      setSelectedIds(Array.from(merged));
    }
  }

  return (
    <div className="space-y-6">
      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Interactive Playground
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Điều chỉnh tổng số bản ghi và số dòng/trang để quan sát cơ chế rút gọn dấu ... tự động.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Slider
            label="Tổng số bản ghi (totalItems)"
            min={5}
            max={250}
            value={totalItems}
            onChange={(val) => {
              setTotalItems(val);
              setPage(1);
            }}
          />
          <Slider
            label="Số bản ghi mỗi trang (itemsPerPage)"
            min={5}
            max={50}
            step={5}
            value={itemsPerPage}
            onChange={(val) => {
              setItemsPerPage(val);
              setPage(1);
            }}
          />
        </div>

        <div className="rounded-lg bg-slate-100 px-3.5 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
          Hiển thị bản ghi #{sliceStart} – #{sliceEnd} / {totalItems} (trang {safePage}/{totalPages})
        </div>

        <Pagination
          currentPage={safePage}
          itemsPerPage={itemsPerPage}
          totalItems={totalItems}
          onPageChange={setPage}
        />
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Custom perPageOptions &amp; itemName
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Tùy chỉnh danh sách số dòng/trang (6 / 12 / 24) và đơn vị hiển thị (&quot;ví&quot;).
          </p>
        </div>

        <Pagination
          currentPage={customPage}
          itemsPerPage={customSize}
          totalItems={60}
          perPageOptions={[6, 12, 24]}
          itemName="ví"
          onPageChange={setCustomPage}
          onItemsPerPageChange={(n) => {
            setCustomSize(n);
            setCustomPage(1);
          }}
        />
      </Card>

      <Card className="p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Table Variant (Live Selection)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Chọn các dòng bên dưới để kiểm thử bộ đếm selectedCount trên thanh phân trang bảng.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={toggleAllVisible}>
              {allVisibleSelected ? 'Bỏ chọn trang' : 'Chọn cả trang'}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              disabled={selectedIds.length === 0}
              onClick={() => setSelectedIds([])}
            >
              Xóa chọn ({selectedIds.length})
            </Button>
          </div>
        </div>

        <div className="divide-y divide-slate-100 border-t border-slate-100 dark:divide-slate-800 dark:border-slate-800">
          {visibleRows.map((row) => (
            <div key={row.id} className="flex items-center justify-between px-5 py-3 text-sm">
              <Checkbox
                checked={selectedIds.includes(row.id)}
                onChange={() => toggleRow(row.id)}
                label={row.label}
                compact
              />
              <span className="font-mono font-bold text-slate-700 dark:text-slate-200">{row.amount}</span>
            </div>
          ))}
        </div>

        <Pagination
          variant="table"
          currentPage={tablePage}
          itemsPerPage={tableSize}
          totalItems={sampleRows.length}
          perPageOptions={[5, 10, 15]}
          selectedCount={selectedIds.length}
          onPageChange={setTablePage}
          onItemsPerPageChange={(n) => {
            setTableSize(n);
            setTablePage(1);
          }}
        />
      </Card>
    </div>
  );
}

export const paginationDemoEntry: ComponentDemoEntry = {
  fileName: 'PaginationDemo.tsx',
  Demo: PaginationDemo,
  code: `import { useState } from 'react';
import { Pagination } from '@/shared/components';

export function PaginationDemo() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);

  return (
    <Pagination
      variant="table"
      currentPage={page}
      itemsPerPage={size}
      totalItems={124}
      perPageOptions={[10, 20, 50]}
      itemName="giao dịch"
      selectedCount={3}
      onPageChange={setPage}
      onItemsPerPageChange={(next) => {
        setSize(next);
        setPage(1);
      }}
    />
  );
}`,
};
