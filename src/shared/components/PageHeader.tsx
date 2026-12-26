import type { ReactNode } from 'react';

export interface PageHeaderProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  actions?: ReactNode;
  stackUntil?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const LAYOUT_CLASSES: Record<'sm' | 'md' | 'lg' | 'xl', { root: string; actions: string }> = {
  sm: {
    root: 'sm:flex-row sm:items-end sm:justify-between',
    actions: 'sm:w-auto',
  },
  md: {
    root: 'md:flex-row md:items-end md:justify-between',
    actions: 'md:w-auto',
  },
  lg: {
    root: 'lg:flex-row lg:items-end lg:justify-between',
    actions: 'lg:w-auto',
  },
  xl: {
    root: 'xl:flex-row xl:items-end xl:justify-between',
    actions: 'xl:w-auto',
  },
};

export function PageHeader({
  title,
  description,
  icon,
  actions,
  stackUntil = 'sm',
  className = '',
}: PageHeaderProps) {
  const responsive = LAYOUT_CLASSES[stackUntil];

  return (
    <div
      className={`flex flex-col gap-3 ${responsive.root} ${className}`.trim()}
    >
      <div className="min-w-0">
        <h1 className="flex items-center gap-2 text-xl font-black tracking-tight text-slate-900 min-[400px]:text-2xl sm:text-3xl dark:text-white">
          {icon}
          <span>{title}</span>
        </h1>
        {description && (
          <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div
          className={`flex w-full min-w-0 max-w-full flex-wrap items-center gap-3 ${responsive.actions}`}
        >
          {actions}
        </div>
      )}
    </div>
  );
}
