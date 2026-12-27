import { useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { Select } from '@/shared/components/Select';

export interface PaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange?: (size: number) => void;
  perPageOptions?: number[];
  selectedCount?: number;
  variant?: 'default' | 'table';
  itemName?: string;
  className?: string;
}

export function Pagination({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  perPageOptions = [10, 20, 50],
  selectedCount = 0,
  variant = 'default',
  itemName,
  className = '',
}: PaginationProps) {
  const { t } = useI18n();
  const safePerPage = Math.max(1, itemsPerPage);
  const totalPages = Math.max(1, Math.ceil(totalItems / safePerPage));
  const safePage = Math.max(1, Math.min(currentPage, totalPages));

  const startIndex = totalItems === 0 ? 0 : (safePage - 1) * safePerPage + 1;
  const endIndex = Math.min(totalItems, safePage * safePerPage);

  const pagesArray = useMemo<(number | '...')[]>(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: (number | '...')[] = [1];
    if (safePage > 3) pages.push('...');
    const start = Math.max(2, safePage - 1);
    const end = Math.min(totalPages - 1, safePage + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (safePage < totalPages - 2) pages.push('...');
    pages.push(totalPages);
    return pages;
  }, [safePage, totalPages]);

  if (totalItems === 0) return null;

  const navBtnClass =
    'flex h-8.5 w-8.5 min-w-[34px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200/60 bg-white text-slate-400 select-none transition-[transform,scale,background-color,opacity] duration-200 hover:bg-slate-100 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-800/60 dark:bg-slate-900 dark:hover:bg-slate-800';

  if (variant === 'table') {
    return (
      <div
        className={`flex flex-col flex-wrap items-center justify-center gap-3 border-t border-slate-100 px-4 py-3.5 select-none sm:flex-row sm:justify-between sm:gap-4 sm:px-5 sm:py-4 dark:border-slate-800 ${className}`.trim()}
      >
        {selectedCount > 0 ? (
          <span className="text-xs font-semibold tabular-nums text-slate-400">
            <span className="font-bold text-primary">{selectedCount}</span>{' '}
            {t('pagination.rows_selected')}
          </span>
        ) : (
          <div className="hidden sm:block" aria-hidden="true" />
        )}

        <div className="flex max-w-full flex-wrap items-center justify-center gap-3 select-none sm:justify-end sm:gap-4">
          {onItemsPerPageChange && perPageOptions.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold whitespace-nowrap text-slate-400">
                {t('pagination.rows_per_page')}
              </span>
              <Select
                options={perPageOptions.map((n) => ({ label: String(n), value: n }))}
                value={itemsPerPage}
                onChange={onItemsPerPageChange}
                menuMinWidth={92}
                placement="auto"
                containerClassName="w-auto"
                triggerClassName="h-8.5 min-w-[68px] pl-3 pr-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums"
              />
            </div>
          )}

          <span className="text-xs font-semibold tabular-nums whitespace-nowrap text-slate-400">
            {startIndex}–{endIndex} {t('pagination.of_short')} {totalItems}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => onPageChange(safePage - 1)}
              aria-label={t('pagination.prev')}
              className={navBtnClass}
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => onPageChange(safePage + 1)}
              aria-label={t('pagination.next')}
              className={navBtnClass}
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col flex-wrap items-center justify-center gap-3 border-t border-slate-100 px-4 py-3.5 select-none sm:flex-row sm:justify-between sm:gap-4 sm:px-5 sm:py-4 dark:border-slate-800 ${className}`.trim()}
    >
      <span className="text-center text-xs font-semibold text-slate-400 sm:text-left">
        {t('pagination.showing')} {startIndex}–{endIndex} {t('pagination.of')} {totalItems}{' '}
        {itemName ?? t('pagination.records')}
      </span>

      <div className="flex max-w-full flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
          aria-label={t('pagination.prev')}
          className={navBtnClass}
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2} />
        </button>

        {pagesArray.map((p, idx) =>
          p === '...' ? (
            <span
              key={`dots-${idx}`}
              className="flex h-8.5 w-8.5 min-w-[34px] shrink-0 items-center justify-center text-xs font-bold text-slate-400"
            >
              ...
            </span>
          ) : (
            <button
              key={p}
              type="button"
              aria-current={safePage === p ? 'page' : undefined}
              onClick={() => p !== safePage && onPageChange(p)}
              className={`flex h-8.5 w-8.5 min-w-[34px] shrink-0 items-center justify-center rounded-xl border text-xs select-none transition-[transform,scale,background-color,opacity] duration-200 active:scale-[0.98] ${
                safePage === p
                  ? 'cursor-default border-transparent bg-primary font-extrabold text-white shadow-md shadow-primary/20'
                  : 'cursor-pointer border-slate-200/60 bg-white font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-800/60 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              {p}
            </button>
          ),
        )}

        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(safePage + 1)}
          aria-label={t('pagination.next')}
          className={navBtnClass}
        >
          <ChevronRight className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
