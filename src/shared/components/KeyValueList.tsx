import type { ReactNode } from 'react';

export interface KeyValueItem {
  key?: string | number;
  label: ReactNode;
  value: ReactNode;
}

export interface KeyValueListProps {
  items: KeyValueItem[];
  className?: string;
}

export function KeyValueList({ items, className = '' }: KeyValueListProps) {
  return (
    <dl
      className={`divide-y divide-slate-200/60 text-xs sm:text-sm dark:divide-slate-800/60 ${className}`.trim()}
    >
      {items.map((item, idx) => (
        <div
          key={item.key ?? idx}
          className="flex flex-wrap items-center justify-between gap-2 py-2.5"
        >
          <dt className="font-medium text-slate-500 dark:text-slate-400">{item.label}</dt>
          <dd className="font-bold tabular-nums text-slate-900 dark:text-white">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
