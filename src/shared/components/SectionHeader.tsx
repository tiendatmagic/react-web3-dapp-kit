import type { ReactNode } from 'react';

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  actions,
  className = '',
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${className}`.trim()}
    >
      <div className="min-w-0 space-y-1.5">
        {eyebrow && (
          <p className="text-[11px] font-bold tracking-widest text-primary uppercase select-none">
            {eyebrow}
          </p>
        )}
        <h2 className="text-xl font-black tracking-tight text-slate-900 min-[400px]:text-2xl sm:text-3xl dark:text-white">
          {title}
        </h2>
        {description && (
          <p className="max-w-3xl text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-400">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
      )}
    </div>
  );
}
