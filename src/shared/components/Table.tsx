import { useMemo, useState, type ReactNode } from 'react';
import { ArrowUp, ChevronDown, Inbox } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { Checkbox } from '@/shared/components/Checkbox';
import { EmptyState } from '@/shared/components/EmptyState';
import { SkeletonLoader } from '@/shared/components/Skeleton';

export interface TableColumn<T extends object> {
  key: Extract<keyof T, string>;
  label: string;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
  headerClassName?: string;
  cellClassName?: string;
  render?: (value: T[Extract<keyof T, string>], row: T, index: number) => ReactNode;
}

export interface TableProps<T extends object> {
  columns: TableColumn<T>[];
  data: T[];
  rowKey: (row: T, index: number) => string | number;
  loading?: boolean;
  hoverable?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIcon?: ReactNode;
  selectable?: boolean;
  selectedKeys?: (string | number)[];
  onSelectionChange?: (keys: (string | number)[]) => void;
  className?: string;
}

export function Table<T extends object>({
  columns,
  data,
  rowKey,
  loading = false,
  hoverable = true,
  emptyTitle,
  emptyDescription,
  emptyIcon,
  selectable = false,
  selectedKeys = [],
  onSelectionChange,
  className = '',
}: TableProps<T>) {
  const { t } = useI18n();
  const [sortKey, setSortKey] = useState<Extract<keyof T, string> | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const processedData = useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const av: unknown = a[sortKey];
      const bv: unknown = b[sortKey];
      if (av === bv) return 0;
      if (av === null || av === undefined) return 1;
      if (bv === null || bv === undefined) return -1;
      let cmp = 0;
      if (av instanceof Date && bv instanceof Date) {
        const at = av.getTime();
        const bt = bv.getTime();
        if (Number.isNaN(at) && Number.isNaN(bt)) cmp = 0;
        else if (Number.isNaN(at)) return 1;
        else if (Number.isNaN(bt)) return -1;
        else cmp = at - bt;
      } else if (typeof av === 'number' && typeof bv === 'number') {
        if (Number.isNaN(av) && Number.isNaN(bv)) cmp = 0;
        else if (Number.isNaN(av)) return 1;
        else if (Number.isNaN(bv)) return -1;
        else cmp = av - bv;
      } else {
        cmp = String(av).localeCompare(String(bv), undefined, { numeric: true });
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [data, sortKey, sortDir]);

  function handleHeaderClick(col: TableColumn<T>) {
    if (!col.sortable) return;
    if (sortKey === col.key) {
      if (sortDir === 'asc') {
        setSortDir('desc');
      } else {
        setSortKey(null);
      }
    } else {
      setSortKey(col.key);
      setSortDir('asc');
    }
  }

  const allRowKeys = useMemo(
    () => processedData.map((row, idx) => rowKey(row, idx)),
    [processedData, rowKey],
  );
  const selectedSet = useMemo(() => new Set(selectedKeys), [selectedKeys]);
  const allChecked = allRowKeys.length > 0 && allRowKeys.every((k) => selectedSet.has(k));
  const someChecked = !allChecked && allRowKeys.some((k) => selectedSet.has(k));

  function toggleAll(checked: boolean) {
    onSelectionChange?.(checked ? allRowKeys : []);
  }

  function toggleRow(key: string | number, checked: boolean) {
    const next = new Set(selectedSet);
    if (checked) next.add(key);
    else next.delete(key);
    onSelectionChange?.(Array.from(next));
  }

  return (
    <div className={`w-full overflow-x-auto ${className}`.trim()}>
      {loading ? (
        <div className="p-6">
          <SkeletonLoader type="table" rows={5} cols={Math.max(columns.length, 3)} />
        </div>
      ) : processedData.length === 0 ? (
        <div className="p-6">
          <EmptyState
            size="sm"
            icon={emptyIcon ?? <Inbox className="h-6 w-6" strokeWidth={1.8} />}
            title={emptyTitle ?? t('table.empty_title')}
            description={emptyDescription ?? t('table.empty_desc')}
          />
        </div>
      ) : (
        <table className="w-full min-w-max border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200/50 bg-slate-100/40 select-none dark:border-slate-800/50 dark:bg-slate-950/20">
              {selectable && (
                <th className="w-12 px-4 py-4">
                  <Checkbox
                    compact
                    ariaLabel={t('table.select_all')}
                    checked={allChecked}
                    indeterminate={someChecked}
                    onChange={toggleAll}
                  />
                </th>
              )}
              {columns.map((col) => {
                const alignClass =
                  col.align === 'center'
                    ? 'justify-center'
                    : col.align === 'right'
                      ? 'justify-end'
                      : 'justify-start';
                const isSorted = sortKey === col.key;
                return (
                  <th
                    key={col.key}
                    aria-sort={
                      col.sortable
                        ? isSorted
                          ? sortDir === 'asc'
                            ? 'ascending'
                            : 'descending'
                          : 'none'
                        : undefined
                    }
                    className={`group px-6 py-4 text-[11px] font-extrabold text-slate-400 transition-[background-color] duration-200 dark:text-slate-500 ${
                      col.sortable
                        ? 'hover:bg-slate-100/40 dark:hover:bg-slate-950/30'
                        : ''
                    } ${col.headerClassName ?? ''}`.trim()}
                  >
                    {col.sortable ? (
                      <button
                        type="button"
                        onClick={() => handleHeaderClick(col)}
                        className={`flex w-full cursor-pointer items-center gap-1.5 select-none focus:outline-none focus-visible:text-primary ${alignClass}`}
                      >
                        <span>{col.label}</span>
                        <span className="inline-flex h-3.5 w-3.5 items-center text-slate-400 dark:text-slate-500">
                          {isSorted ? (
                            <ArrowUp
                              strokeWidth={2.5}
                              className={`h-3.5 w-3.5 shrink-0 origin-center text-primary transition-transform duration-200 ${
                                sortDir === 'desc' ? 'rotate-180' : ''
                              }`}
                            />
                          ) : (
                            <ChevronDown
                              strokeWidth={2}
                              className="h-3.5 w-3.5 shrink-0 text-slate-300 opacity-0 transition-opacity group-hover:opacity-100 dark:text-slate-600"
                            />
                          )}
                        </span>
                      </button>
                    ) : (
                      <div className={`flex items-center gap-1.5 ${alignClass}`}>
                        <span>{col.label}</span>
                      </div>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/40">
            {processedData.map((row, rowIndex) => {
              const key = rowKey(row, rowIndex);
              const isSelected = selectedSet.has(key);
              return (
                <tr
                  key={key}
                  className={`transition-[background-color] duration-150 ${
                    hoverable ? 'hover:bg-slate-100/50 dark:hover:bg-slate-900/40' : ''
                  } ${isSelected ? 'bg-primary/[0.04] dark:bg-primary/[0.08]' : ''}`}
                >
                  {selectable && (
                    <td className="w-12 px-4 py-4">
                      <Checkbox
                        compact
                        ariaLabel={t('table.select_row')}
                        checked={isSelected}
                        onChange={(checked) => toggleRow(key, checked)}
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      style={{ textAlign: col.align ?? 'left' }}
                      className={`px-6 py-4 text-sm font-semibold text-slate-700 dark:text-slate-300 ${col.cellClassName ?? ''}`.trim()}
                    >
                      {col.render
                        ? col.render(row[col.key], row, rowIndex)
                        : String(row[col.key] ?? '')}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
