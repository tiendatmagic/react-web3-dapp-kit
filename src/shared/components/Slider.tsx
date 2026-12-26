import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

export type SliderRangeValue = [number, number];

interface BaseSliderProps {
  min?: number;
  max?: number;
  step?: number;
  minGap?: number;
  marks?: boolean;
  presets?: number[];
  showValueLabel?: boolean;
  valueLabelDisplay?: 'auto' | 'always';
  formatValue?: (val: number) => string;
  label?: string;
  disabled?: boolean;
  className?: string;
}

export type SliderProps = BaseSliderProps &
  (
    | {
        range?: false;
        value: number;
        onChange: (value: number) => void;
      }
    | {
        range: true;
        value: SliderRangeValue;
        onChange: (value: SliderRangeValue) => void;
      }
  );

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function snapValue(raw: number, min: number, max: number, step: number): number {
  const safeStep = step > 0 ? step : 1;
  const snapped = Math.round((raw - min) / safeStep) * safeStep + min;
  const precision = (safeStep.toString().split('.')[1] ?? '').length;
  return clamp(Number(snapped.toFixed(precision)), min, max);
}

export function Slider(props: SliderProps) {
  const {
    min = 0,
    max = 100,
    step = 1,
    minGap = 0,
    marks = false,
    presets,
    showValueLabel = true,
    valueLabelDisplay = 'auto',
    formatValue = (v) => String(v),
    label,
    disabled = false,
    className = '',
  } = props;

  const trackRef = useRef<HTMLDivElement>(null);
  const activeThumbRef = useRef<'single' | 'start' | 'end' | null>(null);
  const [dragging, setDragging] = useState<'single' | 'start' | 'end' | null>(null);
  const [focused, setFocused] = useState<'single' | 'start' | 'end' | null>(null);
  const [hovered, setHovered] = useState<'single' | 'start' | 'end' | null>(null);

  const safeSpan = Math.max(max - min, 0.0001);
  const toPercent = (val: number) => clamp(((val - min) / safeSpan) * 100, 0, 100);

  const valueFromClientX = useCallback(
    (clientX: number) => {
      const rect = trackRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return min;
      const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
      return snapValue(min + ratio * (max - min), min, max, step);
    },
    [max, min, step],
  );

  const updateAtClientX = useCallback(
    (clientX: number, thumb: 'single' | 'start' | 'end') => {
      const next = valueFromClientX(clientX);
      if (props.range) {
        const [start, end] = props.value;
        if (thumb === 'start') {
          props.onChange([Math.min(next, end - minGap), end]);
        } else {
          props.onChange([start, Math.max(next, start + minGap)]);
        }
      } else {
        props.onChange(next);
      }
    },
    [minGap, props, valueFromClientX],
  );

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    if (disabled) return;
    e.preventDefault();
    const clickVal = valueFromClientX(e.clientX);
    let thumb: 'single' | 'start' | 'end' = 'single';
    if (props.range) {
      const [start, end] = props.value;
      thumb = Math.abs(clickVal - start) <= Math.abs(clickVal - end) ? 'start' : 'end';
    }
    activeThumbRef.current = thumb;
    setDragging(thumb);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateAtClientX(e.clientX, thumb);
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (disabled || !activeThumbRef.current) return;
    updateAtClientX(e.clientX, activeThumbRef.current);
  }

  function handlePointerUp() {
    activeThumbRef.current = null;
    setDragging(null);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>, thumb: 'single' | 'start' | 'end') {
    if (disabled) return;
    let delta = 0;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') delta = step;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') delta = -step;
    else if (e.key === 'Home') delta = min - max;
    else if (e.key === 'End') delta = max - min;
    else return;

    e.preventDefault();
    if (props.range) {
      const [start, end] = props.value;
      if (thumb === 'start') {
        const next = snapValue(start + delta, min, end - minGap, step);
        props.onChange([next, end]);
      } else {
        const next = snapValue(end + delta, start + minGap, max, step);
        props.onChange([start, next]);
      }
    } else {
      props.onChange(snapValue(props.value + delta, min, max, step));
    }
  }

  const singlePct = props.range ? 0 : toPercent(props.value);
  const startPct = props.range ? toPercent(props.value[0]) : 0;
  const endPct = props.range ? toPercent(props.value[1]) : singlePct;
  const showTip = (thumb: 'single' | 'start' | 'end') =>
    showValueLabel &&
    (valueLabelDisplay === 'always' ||
      dragging === thumb ||
      focused === thumb ||
      hovered === thumb);

  const markStops = [0, 25, 50, 75, 100];

  return (
    <div className={`w-full space-y-2 ${disabled ? 'opacity-55' : ''} ${className}`.trim()}>
      {(label || (!props.range && presets && presets.length > 0)) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {label && <span className="form-label">{label}</span>}
          {!props.range && presets && presets.length > 0 && (
            <div className="flex items-center gap-1">
              {presets.map((preset) => {
                const active = props.value === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    disabled={disabled}
                    onClick={() => props.onChange(clamp(preset, min, max))}
                    className={`rounded-lg px-2 py-0.5 text-[11px] font-bold select-none transition-[background-color,opacity] duration-150 ${
                      active
                        ? 'bg-primary text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {formatValue(preset)}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative flex h-8 w-full touch-none items-center select-none ${
          disabled ? 'cursor-not-allowed' : 'cursor-pointer'
        }`}
      >
        <div className="relative h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]"
            style={{
              left: `${startPct}%`,
              width: `${Math.max(0, endPct - startPct)}%`,
            }}
          />

          {marks &&
            markStops.map((pct) => (
              <span
                key={pct}
                className="pointer-events-none absolute top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 dark:bg-slate-950/70"
                style={{ left: `${pct}%` }}
              />
            ))}
        </div>

        {props.range ? (
          <>
            {(['start', 'end'] as const).map((thumb, idx) => {
              const val = props.value[idx];
              const pct = idx === 0 ? startPct : endPct;
              return (
                <div
                  key={thumb}
                  role="slider"
                  tabIndex={disabled ? -1 : 0}
                  aria-label={label ? `${label} ${thumb}` : thumb}
                  aria-valuemin={min}
                  aria-valuemax={max}
                  aria-valuenow={val}
                  onKeyDown={(e) => handleKeyDown(e, thumb)}
                  onFocus={() => setFocused(thumb)}
                  onBlur={() => setFocused((f) => (f === thumb ? null : f))}
                  onPointerEnter={() => setHovered(thumb)}
                  onPointerLeave={() => setHovered((h) => (h === thumb ? null : h))}
                  className={`absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-white shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:bg-slate-900 ${
                    dragging === thumb ? 'scale-110' : 'hover:scale-105'
                  } transition-[transform,scale,box-shadow] duration-150`}
                  style={{ left: `${pct}%` }}
                >
                  {showTip(thumb) && (
                    <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-lg bg-slate-900 px-2 py-0.5 text-[11px] font-bold whitespace-nowrap text-white shadow-md dark:bg-white dark:text-slate-900">
                      {formatValue(val)}
                    </span>
                  )}
                </div>
              );
            })}
          </>
        ) : (
          <div
            role="slider"
            tabIndex={disabled ? -1 : 0}
            aria-label={label}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={props.value}
            onKeyDown={(e) => handleKeyDown(e, 'single')}
            onFocus={() => setFocused('single')}
            onBlur={() => setFocused((f) => (f === 'single' ? null : f))}
            onPointerEnter={() => setHovered('single')}
            onPointerLeave={() => setHovered((h) => (h === 'single' ? null : h))}
            className={`absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-white shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:bg-slate-900 ${
              dragging === 'single' ? 'scale-110' : 'hover:scale-105'
            } transition-[transform,scale,box-shadow] duration-150`}
            style={{ left: `${singlePct}%` }}
          >
            {showTip('single') && (
              <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-lg bg-slate-900 px-2 py-0.5 text-[11px] font-bold whitespace-nowrap text-white shadow-md dark:bg-white dark:text-slate-900">
                {formatValue(props.value)}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
