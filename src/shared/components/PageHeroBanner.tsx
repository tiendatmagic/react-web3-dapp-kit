import type { ReactNode } from 'react';
import { useTheme } from '@/core/contexts/theme.context';
import { AmbientShaderCanvas } from './AmbientShaderCanvas';

export interface PageHeroMetric {
  key: string;
  label: string;
  value: ReactNode;
  sub?: string;
}

export interface PageHeroBannerProps {
  icon?: ReactNode;
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  metrics?: PageHeroMetric[];
  className?: string;
}

export function PageHeroBanner({
  icon,
  eyebrow,
  title,
  description,
  actions,
  metrics,
  className = '',
}: PageHeroBannerProps) {
  const { theme } = useTheme();

  return (
    <section
      className={`relative overflow-hidden rounded-xl border border-slate-200/70 bg-white p-5 sm:p-7 dark:border-slate-800/70 dark:bg-slate-950 ${className}`.trim()}
    >
      <AmbientShaderCanvas theme={theme} />
      <div
        aria-hidden="true"
        className="hero-grid-pattern pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-3.5 sm:gap-4">
            {icon && (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-white sm:h-12 sm:w-12">
                {icon}
              </div>
            )}
            <div className="min-w-0 space-y-1">
              {eyebrow && (
                <p className="flex items-center gap-2 text-[11px] font-bold tracking-widest text-primary uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {eyebrow}
                </p>
              )}
              <h1 className="text-2xl leading-tight font-black tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {title}
              </h1>
              {description && (
                <p className="max-w-2xl text-xs font-medium leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                  {description}
                </p>
              )}
            </div>
          </div>

          {actions && <div className="flex shrink-0 flex-wrap items-center gap-2.5">{actions}</div>}
        </div>

        {metrics && metrics.length > 0 && (
          <div className="grid grid-cols-1 gap-3 border-t border-slate-200/60 pt-5 sm:grid-cols-3 dark:border-slate-800/60">
            {metrics.map((metric) => (
              <div
                key={metric.key}
                className="rounded-xl border border-slate-200/70 bg-white/85 px-4 py-3 dark:border-slate-800/70 dark:bg-slate-900/80"
              >
                <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {metric.label}
                </div>
                <div className="mt-1 truncate text-lg font-black tabular-nums text-slate-900 sm:text-xl dark:text-white">
                  {metric.value}
                </div>
                {metric.sub && (
                  <div className="mt-0.5 truncate text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {metric.sub}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
