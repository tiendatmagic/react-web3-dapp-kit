import type { ReactNode } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';

export interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  iconBgGradient?: string;
  changeValue?: string;
  changeType?: 'increase' | 'decrease' | 'neutral';
  subtitle?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  icon,
  iconBgGradient = 'from-[var(--color-primary)] to-[var(--color-secondary)]',
  changeValue,
  changeType = 'neutral',
  subtitle,
  className = '',
}: StatCardProps) {
  return (
    <div
      className={`@container relative rounded-xl border border-slate-200/60 bg-white p-4 shadow-xs transition-[box-shadow] duration-200 hover:shadow-md hover:border-primary/30 sm:p-5 lg:p-6 dark:border-slate-800/60 dark:bg-slate-900/60 dark:hover:border-primary/30 ${className}`.trim()}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <span className="min-w-0 text-xs font-semibold leading-snug text-slate-500 select-none dark:text-slate-400">
          {title}
        </span>

        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white sm:h-10 sm:w-10 ${iconBgGradient}`}
        >
          {icon}
        </div>
      </div>

      <div className="mt-3 flex min-w-0 flex-wrap items-baseline justify-between gap-2 sm:mt-4">
        <h3 className="min-w-0 text-xl font-extrabold tabular-nums text-slate-800 sm:text-2xl @[280px]:text-3xl dark:text-slate-100">
          {value}
        </h3>

        {changeValue && (
          <span
            className={`inline-flex shrink-0 items-center gap-0.5 text-xs font-semibold tabular-nums select-none ${
              changeType === 'increase'
                ? 'text-emerald-600 dark:text-emerald-400'
                : changeType === 'decrease'
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {changeType === 'increase' && <ArrowUp className="h-3 w-3" strokeWidth={2.5} />}
            {changeType === 'decrease' && <ArrowDown className="h-3 w-3" strokeWidth={2.5} />}
            {changeValue}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="mt-1.5 min-w-0 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
