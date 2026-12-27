import { useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import { Star } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { Tooltip } from '@/shared/components/Tooltip';

export type RatingSize = 'sm' | 'md' | 'lg';
export type RatingColor = 'warning' | 'primary' | 'danger';

export interface RatingProps {
  value: number;
  onChange?: (value: number) => void;
  max?: number;
  size?: RatingSize;
  color?: RatingColor;
  allowHalf?: boolean;
  allowClear?: boolean;
  showValue?: boolean;
  showHoverHint?: boolean;
  labels?: readonly string[];
  disabled?: boolean;
  readOnly?: boolean;
  ariaLabel?: string;
  className?: string;
}

const ICON_SIZES: Record<RatingSize, string> = {
  sm: 'h-4.5 w-4.5',
  md: 'h-6 w-6',
  lg: 'h-7 w-7',
};

const ACTIVE_COLORS: Record<RatingColor, string> = {
  warning: 'fill-amber-400 text-amber-400',
  primary: 'fill-primary text-primary',
  danger: 'fill-rose-500 text-rose-500 dark:fill-rose-400 dark:text-rose-400',
};

const HALO_COLORS: Record<RatingColor, string> = {
  warning: 'bg-amber-400/15 dark:bg-amber-400/20',
  primary: 'bg-primary/12 dark:bg-primary/20',
  danger: 'bg-rose-500/12 dark:bg-rose-400/20',
};

function getFillPercent(star: number, current: number, allowHalf: boolean): 0 | 50 | 100 {
  if (current >= star) return 100;
  if (allowHalf && current >= star - 0.5) return 50;
  return 0;
}

export function Rating({
  value,
  onChange,
  max = 5,
  size = 'md',
  color = 'warning',
  allowHalf = false,
  allowClear = true,
  showValue = false,
  showHoverHint = false,
  labels = [],
  disabled = false,
  readOnly = false,
  ariaLabel,
  className = '',
}: RatingProps) {
  const { t } = useI18n();
  const safeMax = Math.max(1, Math.round(max));
  const clamp = (v: number) => Math.max(0, Math.min(safeMax, v));
  const committed = clamp(Number.isFinite(value) ? value : 0);

  const [hover, setHover] = useState<number | null>(null);
  const [justCommitted, setJustCommitted] = useState(false);

  const isInteractive = !disabled && !readOnly && Boolean(onChange);
  const isClearPreview =
    isInteractive && !justCommitted && hover !== null && allowClear && committed > 0 && hover === committed;
  const previewActive =
    isInteractive &&
    !justCommitted &&
    hover !== null &&
    (hover !== committed || (allowClear && committed > 0));
  const displayValue = previewActive ? (hover ?? committed) : committed;
  const hoveredStar = previewActive && hover !== null ? Math.ceil(hover) : -1;

  const activeLabel =
    displayValue > 0 && labels.length > 0
      ? labels[Math.max(0, Math.min(Math.ceil(displayValue) - 1, labels.length - 1))] ?? ''
      : '';

  const hoverHint = !previewActive || hover === null
    ? ''
    : isClearPreview
      ? t('rating.click_to_clear')
      : committed > 0
        ? `${committed} → ${hover}`
        : `${hover} / ${safeMax}`;

  function resolveValue(star: number, e: MouseEvent<HTMLElement> | PointerEvent<HTMLElement>): number {
    if (!allowHalf) return star;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return star;
    return e.clientX - rect.left <= rect.width / 2 ? star - 0.5 : star;
  }

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (!isInteractive) return;
    const step = allowHalf ? 0.5 : 1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setJustCommitted(true);
      onChange?.(clamp(committed + step));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setJustCommitted(true);
      onChange?.(clamp(committed - step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setJustCommitted(true);
      onChange?.(step);
    } else if (e.key === 'End') {
      e.preventDefault();
      setJustCommitted(true);
      onChange?.(safeMax);
    } else if (allowClear && (e.key === '0' || e.key === 'Backspace' || e.key === 'Delete')) {
      e.preventDefault();
      setJustCommitted(true);
      onChange?.(0);
    }
  }

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2.5 select-none ${
        disabled ? 'opacity-50' : ''
      } ${className}`.trim()}
    >
      <div
        role="slider"
        tabIndex={isInteractive ? 0 : -1}
        aria-label={ariaLabel ?? t('rating.aria_label')}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={committed}
        aria-disabled={disabled || undefined}
        aria-readonly={readOnly || undefined}
        onKeyDown={handleKeyDown}
        onMouseLeave={() => {
          setJustCommitted(false);
          setHover(null);
        }}
        className={`inline-flex items-center gap-1 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
          isInteractive ? 'cursor-pointer' : 'cursor-default'
        }`}
      >
        {Array.from({ length: safeMax }, (_, idx) => {
          const star = idx + 1;
          const committedPct = getFillPercent(star, committed, allowHalf);
          const hoverPct = previewActive && hover !== null ? getFillPercent(star, hover, allowHalf) : committedPct;
          const solidPct = previewActive && !isClearPreview ? Math.min(committedPct, hoverPct) : committedPct;
          const addPct = previewActive && !isClearPreview && hoverPct > committedPct ? hoverPct : 0;
          const isHoveredStar = star === hoveredStar;

          const starEl = (
            <button
              key={star}
              type="button"
              tabIndex={-1}
              disabled={disabled}
              aria-label={`${star}`}
              onPointerMove={(e) => {
                if (!isInteractive) return;
                const next = resolveValue(star, e);
                if (next !== hover) {
                  setJustCommitted(false);
                  setHover(next);
                }
              }}
              onClick={(e) => {
                if (!isInteractive) return;
                const next = resolveValue(star, e);
                const finalVal = allowClear && next === committed ? 0 : next;
                setJustCommitted(true);
                onChange?.(finalVal);
              }}
              className={`relative inline-flex items-center justify-center rounded-full p-0.5 outline-none transition-[transform,scale] duration-150 ${
                isInteractive ? 'cursor-pointer active:scale-90' : 'cursor-default'
              } ${isHoveredStar ? 'scale-110' : ''}`}
            >
              {isHoveredStar && (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-1 rounded-full ${
                    isClearPreview ? 'bg-slate-400/15 dark:bg-slate-500/25' : HALO_COLORS[color]
                  }`}
                />
              )}
              <span className={`relative block ${ICON_SIZES[size]}`}>
                <Star
                  className={`${ICON_SIZES[size]} text-slate-300 dark:text-slate-700`}
                  strokeWidth={1.8}
                />
                {solidPct > 0 && (
                  <span
                    className={`pointer-events-none absolute inset-y-0 left-0 overflow-hidden ${
                      isClearPreview ? 'opacity-35' : 'opacity-100'
                    }`}
                    style={{ width: `${solidPct}%` }}
                  >
                    <Star className={`${ICON_SIZES[size]} ${ACTIVE_COLORS[color]}`} strokeWidth={1.8} />
                  </span>
                )}
                {addPct > 0 && (
                  <span
                    className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden opacity-55"
                    style={{ width: `${addPct}%` }}
                  >
                    <Star className={`${ICON_SIZES[size]} ${ACTIVE_COLORS[color]}`} strokeWidth={1.8} />
                  </span>
                )}
              </span>
            </button>
          );

          if (showHoverHint && isHoveredStar && hoverHint) {
            return (
              <Tooltip key={star} content={hoverHint} placement="top" delayMs={0}>
                {starEl}
              </Tooltip>
            );
          }

          return starEl;
        })}
      </div>

      {(showValue || activeLabel) && (
        <div className="flex items-center gap-1.5 text-xs font-bold">
          {showValue && (
            <span className="tabular-nums text-slate-700 dark:text-slate-200">
              {displayValue} / {safeMax}
            </span>
          )}
          {activeLabel && (
            <span className="text-primary">{activeLabel}</span>
          )}
        </div>
      )}
    </div>
  );
}
