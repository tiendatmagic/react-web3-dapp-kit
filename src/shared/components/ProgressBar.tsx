export interface ProgressBarProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  barClassName?: string;
  trackClassName?: string;
  ariaLabel?: string;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ProgressBarProps['size']>, string> = {
  sm: 'h-1.5',
  md: 'h-2',
  lg: 'h-3',
};

export function ProgressBar({
  value,
  max = 100,
  size = 'md',
  barClassName = 'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]',
  trackClassName = 'bg-slate-200/80 dark:bg-slate-800',
  ariaLabel,
  className = '',
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 100;
  const percent = Math.max(0, Math.min(100, (value / safeMax) * 100));

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuenow={Math.round(percent)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full overflow-hidden rounded-full ${SIZE_CLASSES[size]} ${trackClassName} ${className}`.trim()}
    >
      <div
        className={`h-full rounded-full transition-[width] duration-500 ease-out ${barClassName}`}
        style={{ width: `${percent > 0 ? Math.max(2, percent) : 0}%` }}
      />
    </div>
  );
}
