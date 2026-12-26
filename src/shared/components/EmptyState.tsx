import type { ReactNode } from 'react';

export type EmptyStateSize = 'sm' | 'md' | 'lg';

export interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description?: string;
  size?: EmptyStateSize;
  className?: string;
  children?: ReactNode;
}

export function EmptyState({
  icon,
  title,
  description,
  size = 'md',
  className = '',
  children,
}: EmptyStateProps) {
  const paddingCls =
    size === 'sm' ? 'px-4 py-6' : size === 'md' ? 'px-6 py-10 sm:px-8' : 'px-8 py-16 sm:px-12';
  const iconBoxCls =
    size === 'sm' ? 'h-12 w-12' : size === 'md' ? 'h-16 w-16' : 'h-20 w-20';
  const titleCls =
    size === 'sm' ? 'text-base' : size === 'md' ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl';
  const descCls = size === 'sm' ? 'text-xs' : size === 'md' ? 'text-sm' : 'text-base';

  return (
    <div
      className={`flex h-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-300/80 bg-slate-100/50 text-center transition-[background-color,box-shadow] duration-200 dark:border-slate-800/80 dark:bg-slate-900/30 ${paddingCls} ${className}`.trim()}
    >
      <div
        className={`mb-4 inline-flex items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary dark:border-primary/25 dark:bg-primary/15 ${iconBoxCls}`}
      >
        {icon}
      </div>

      <h3 className={`font-bold text-slate-800 dark:text-slate-100 ${titleCls}`}>{title}</h3>

      {description && (
        <p className={`mt-1.5 max-w-md font-medium leading-relaxed text-slate-500 dark:text-slate-400 ${descCls}`}>
          {description}
        </p>
      )}

      {children && (
        <div className="mt-5 flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row">
          {children}
        </div>
      )}
    </div>
  );
}
