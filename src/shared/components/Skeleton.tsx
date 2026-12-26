export interface SkeletonProps {
  className?: string;
  animation?: 'shimmer' | 'pulse';
}

export function Skeleton({ className = 'h-4 w-full', animation = 'shimmer' }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`block rounded-md bg-slate-200 dark:bg-slate-800 ${
        animation === 'shimmer' ? 'skeleton-shimmer' : 'animate-pulse'
      } ${className}`.trim()}
    />
  );
}

export type SkeletonPreset = 'table' | 'dashboard' | 'card-grid' | 'form' | 'list';

export interface SkeletonLoaderProps {
  type?: SkeletonPreset;
  rows?: number;
  cols?: number;
  cards?: number;
  showHeader?: boolean;
  animation?: 'shimmer' | 'pulse';
  className?: string;
}

export function SkeletonLoader({
  type = 'list',
  rows = 3,
  cols = 4,
  cards = 4,
  showHeader = true,
  animation = 'shimmer',
  className = '',
}: SkeletonLoaderProps) {
  const animClass = animation === 'shimmer' ? 'skeleton-shimmer' : 'animate-pulse';

  return (
    <div
      aria-hidden="true"
      className={`space-y-6 ${animClass} ${className}`.trim()}
    >
      {type === 'table' && (
        <>
          {showHeader && (
            <div className="flex items-center gap-3">
              <div className="h-10 flex-1 rounded-xl bg-slate-200 dark:bg-slate-800" />
              <div className="h-10 w-28 shrink-0 rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
          )}
          <div className="flex gap-4 px-4">
            {Array.from({ length: cols }).map((_, i) => (
              <div key={i} className="h-4 flex-1 rounded-md bg-slate-200 dark:bg-slate-800" />
            ))}
          </div>
          {Array.from({ length: rows }).map((_, r) => (
            <div
              key={r}
              className="flex gap-4 rounded-xl border border-slate-100 px-4 py-3 dark:border-slate-800"
            >
              {Array.from({ length: cols }).map((__, c) => (
                <div key={c} className="h-4 flex-1 rounded-md bg-slate-100 dark:bg-slate-800/50" />
              ))}
            </div>
          ))}
        </>
      )}

      {type === 'dashboard' && (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="w-2/3 space-y-3">
                  <div className="h-4 w-3/4 rounded-md bg-slate-200 dark:bg-slate-800" />
                  <div className="h-8 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
                </div>
                <div className="h-12 w-12 rounded-xl bg-slate-200 dark:bg-slate-800" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {Array.from({ length: 2 }).map((_, i) => (
              <div
                key={i}
                className="h-[280px] space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="h-6 w-1/4 rounded-md bg-slate-200 dark:bg-slate-800" />
                <div className="h-48 rounded-xl bg-slate-100 dark:bg-slate-800/40" />
              </div>
            ))}
          </div>
        </>
      )}

      {type === 'card-grid' && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: cards }).map((_, i) => (
            <div
              key={i}
              className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="h-32 rounded-xl bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-3/4 rounded-md bg-slate-200 dark:bg-slate-800" />
              <div className="h-3 w-1/2 rounded-md bg-slate-100 dark:bg-slate-800/60" />
              <div className="mt-2 h-8 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>
          ))}
        </div>
      )}

      {type === 'form' && (
        <div className="max-w-lg space-y-5">
          {Array.from({ length: rows }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-3.5 w-1/4 rounded-md bg-slate-200 dark:bg-slate-800" />
              <div className="h-10 w-full rounded-xl bg-slate-100 dark:bg-slate-800/50" />
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <div className="h-10 flex-1 rounded-xl bg-slate-200 dark:bg-slate-800" />
            <div className="h-10 w-32 rounded-xl bg-slate-300 dark:bg-slate-700" />
          </div>
        </div>
      )}

      {type === 'list' && (
        <div className="space-y-3">
          {Array.from({ length: rows }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="h-10 w-10 shrink-0 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-2/3 rounded-md bg-slate-200 dark:bg-slate-800" />
                <div className="h-3 w-1/3 rounded-md bg-slate-100 dark:bg-slate-800/60" />
              </div>
              <div className="h-6 w-16 shrink-0 rounded-full bg-slate-200 dark:bg-slate-800" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
