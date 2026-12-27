export type ProgressType = 'bar' | 'circle' | 'semicircle' | 'segments' | 'steps';
export type ProgressVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'gradient';
export type ProgressSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ProgressValuePosition = 'right' | 'top' | 'inside' | 'bottom' | 'none';

export interface ProgressSegment {
  value: number;
  label?: string;
  colorClass?: string;
}

export interface ProgressBarProps {
  value: number;
  max?: number;
  type?: ProgressType;
  variant?: ProgressVariant;
  size?: ProgressSize;
  label?: string;
  showValue?: boolean;
  valuePosition?: ProgressValuePosition;
  formatValue?: (percent: number, value: number) => string;
  striped?: boolean;
  animated?: boolean;
  indeterminate?: boolean;
  steps?: number;
  segments?: ProgressSegment[];
  strokeWidth?: number;
  barClassName?: string;
  trackClassName?: string;
  ariaLabel?: string;
  className?: string;
}

const SIZE_CLASSES: Record<ProgressSize, string> = {
  xs: 'h-1',
  sm: 'h-1.5',
  md: 'h-2',
  lg: 'h-3',
  xl: 'h-5',
};

const CIRCLE_SIZES: Record<ProgressSize, number> = {
  xs: 40,
  sm: 56,
  md: 76,
  lg: 100,
  xl: 128,
};

const VARIANT_BAR_CLASSES: Record<ProgressVariant, string> = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-500',
  info: 'bg-sky-500',
  gradient: 'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]',
};

const VARIANT_STROKE_CLASSES: Record<ProgressVariant, string> = {
  primary: 'stroke-primary',
  secondary: 'stroke-secondary',
  success: 'stroke-emerald-500',
  warning: 'stroke-amber-500',
  danger: 'stroke-rose-500',
  info: 'stroke-sky-500',
  gradient: 'stroke-primary',
};

export function ProgressBar({
  value,
  max = 100,
  type = 'bar',
  variant = 'gradient',
  size = 'md',
  label,
  showValue = false,
  valuePosition = 'right',
  formatValue,
  striped = false,
  animated = true,
  indeterminate = false,
  steps = 5,
  segments,
  strokeWidth,
  barClassName,
  trackClassName = 'bg-slate-200/80 dark:bg-slate-800',
  ariaLabel,
  className = '',
}: ProgressBarProps) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const safeValue = Number.isFinite(value) ? value : 0;
  const percent = Math.max(0, Math.min(100, (safeValue / safeMax) * 100));
  const roundedPercent = Math.round(percent);
  const valueText = formatValue ? formatValue(roundedPercent, safeValue) : `${roundedPercent}%`;
  const effectiveBarCls = barClassName ?? VARIANT_BAR_CLASSES[variant];

  if (type === 'circle' || type === 'semicircle') {
    const dim = CIRCLE_SIZES[size];
    const stroke = strokeWidth ?? Math.max(4, Math.round(dim * 0.1));
    const radius = (dim - stroke) / 2;
    const circumference = 2 * Math.PI * radius;
    const isSemi = type === 'semicircle';
    const arcLen = isSemi ? circumference / 2 : circumference;
    const dashOffset = arcLen - (percent / 100) * arcLen;
    const svgHeight = isSemi ? dim / 2 + stroke : dim;

    return (
      <div
        role="progressbar"
        aria-label={ariaLabel ?? label}
        aria-valuenow={indeterminate ? undefined : roundedPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`inline-flex flex-col items-center gap-1.5 ${className}`.trim()}
      >
        <div className="relative inline-flex items-center justify-center" style={{ width: dim, height: svgHeight }}>
          <svg
            width={dim}
            height={svgHeight}
            viewBox={`0 0 ${dim} ${svgHeight}`}
            className="overflow-visible"
          >
            <circle
              cx={dim / 2}
              cy={dim / 2}
              r={radius}
              fill="none"
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={isSemi ? `${arcLen} ${circumference}` : undefined}
              transform={isSemi ? `rotate(180 ${dim / 2} ${dim / 2})` : undefined}
              className="stroke-slate-200/90 dark:stroke-slate-800"
            />
            <circle
              cx={dim / 2}
              cy={dim / 2}
              r={radius}
              fill="none"
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={`${arcLen} ${circumference}`}
              strokeDashoffset={indeterminate ? arcLen * 0.65 : dashOffset}
              transform={`rotate(${isSemi ? 180 : -90} ${dim / 2} ${dim / 2})`}
              className={`${VARIANT_STROKE_CLASSES[variant]} transition-[stroke-dashoffset] duration-500 ease-out`}
            />
          </svg>
          {(showValue || valuePosition !== 'none') && (
            <span
              className={`absolute font-extrabold tabular-nums text-slate-900 dark:text-white ${
                isSemi ? 'bottom-0.5 text-sm' : size === 'xs' ? 'text-[10px]' : size === 'sm' ? 'text-xs' : 'text-sm'
              }`}
            >
              {valueText}
            </span>
          )}
        </div>
        {label && (
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {label}
          </span>
        )}
      </div>
    );
  }

  if (type === 'steps') {
    const safeSteps = Math.max(2, Math.floor(steps));
    const filledCount = Math.round((percent / 100) * safeSteps);

    return (
      <div className={`w-full space-y-1.5 ${className}`.trim()}>
        {(label || (showValue && valuePosition === 'top')) && (
          <div className="flex items-center justify-between gap-2">
            {label && <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{label}</span>}
            {showValue && valuePosition === 'top' && (
              <span className="text-xs font-bold tabular-nums text-slate-700 dark:text-slate-200">{valueText}</span>
            )}
          </div>
        )}
        <div
          role="progressbar"
          aria-label={ariaLabel ?? label}
          aria-valuenow={roundedPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="flex w-full items-center gap-1.5"
        >
          {Array.from({ length: safeSteps }, (_, i) => (
            <div
              key={i}
              className={`flex-1 overflow-hidden rounded-full ${SIZE_CLASSES[size]} ${trackClassName}`}
            >
              <div
                className={`h-full rounded-full ${effectiveBarCls} transition-[opacity,transform] duration-300 ${
                  i < filledCount ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'segments' && segments && segments.length > 0) {
    const totalSeg = Math.max(safeMax, segments.reduce((sum, s) => sum + Math.max(0, s.value), 0) || 100);
    return (
      <div className={`w-full space-y-1.5 ${className}`.trim()}>
        {label && <span className="block text-xs font-semibold text-slate-600 dark:text-slate-400">{label}</span>}
        <div
          role="progressbar"
          aria-label={ariaLabel ?? label}
          className={`flex w-full overflow-hidden rounded-full ${SIZE_CLASSES[size]} ${trackClassName}`}
        >
          {segments.map((seg, idx) => {
            const w = Math.max(0, Math.min(100, (seg.value / totalSeg) * 100));
            return (
              <div
                key={`${seg.label ?? idx}-${idx}`}
                title={seg.label ? `${seg.label}: ${Math.round(w)}%` : `${Math.round(w)}%`}
                style={{ width: `${w}%` }}
                className={`h-full transition-[width] duration-500 ease-out ${
                  seg.colorClass ?? effectiveBarCls
                }`}
              />
            );
          })}
        </div>
        {showValue && (
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {segments.map((seg, idx) => (
              <span key={`${seg.label ?? idx}-${idx}`} className="inline-flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${seg.colorClass ?? effectiveBarCls}`} />
                <span>{seg.label ?? `#${idx + 1}`}</span>
                <span className="tabular-nums font-bold text-slate-700 dark:text-slate-200">
                  {Math.round((seg.value / totalSeg) * 100)}%
                </span>
              </span>
            ))}
          </div>
        )}
      </div>
    );
  }

  const showInside = showValue && valuePosition === 'inside' && size === 'xl' && !indeterminate;
  const barNode = (
    <div
      role="progressbar"
      aria-label={ariaLabel ?? label}
      aria-valuenow={indeterminate ? undefined : roundedPercent}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full overflow-hidden rounded-full ${SIZE_CLASSES[size]} ${trackClassName}`}
    >
      <div
        className={`relative flex h-full items-center justify-end rounded-full ${effectiveBarCls} ${
          indeterminate
            ? 'progress-fill-indeterminate w-full'
            : `transition-[width] duration-500 ease-out ${
                striped ? `progress-striped ${animated ? 'progress-striped-animated' : ''}` : ''
              }`
        }`.trim()}
        style={indeterminate ? undefined : { width: `${percent > 0 ? Math.max(2, percent) : 0}%` }}
      >
        {showInside && roundedPercent >= 12 && (
          <span className="relative z-10 pr-2 text-[10px] font-extrabold tabular-nums text-white">
            {valueText}
          </span>
        )}
      </div>
    </div>
  );

  if (!label && (!showValue || valuePosition === 'none')) {
    return <div className={`w-full ${className}`.trim()}>{barNode}</div>;
  }

  if (showValue && valuePosition === 'right') {
    return (
      <div className={`w-full space-y-1 ${className}`.trim()}>
        {label && <span className="block text-xs font-semibold text-slate-600 dark:text-slate-400">{label}</span>}
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">{barNode}</div>
          <span className="shrink-0 text-xs font-bold tabular-nums text-slate-700 dark:text-slate-200">
            {valueText}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full space-y-1.5 ${className}`.trim()}>
      {(label || (showValue && valuePosition === 'top')) && (
        <div className="flex items-center justify-between gap-2">
          {label && <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{label}</span>}
          {showValue && valuePosition === 'top' && (
            <span className="text-xs font-bold tabular-nums text-slate-700 dark:text-slate-200">{valueText}</span>
          )}
        </div>
      )}
      {barNode}
      {showValue && valuePosition === 'bottom' && (
        <div className="flex justify-end">
          <span className="text-xs font-bold tabular-nums text-slate-500 dark:text-slate-400">{valueText}</span>
        </div>
      )}
    </div>
  );
}
