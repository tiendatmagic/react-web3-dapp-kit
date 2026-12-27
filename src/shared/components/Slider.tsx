import { useCallback, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

export type SliderRangeValue = [number, number];

interface BaseSliderProps {
  min?: number;
  max?: number;
  step?: number;
  minGap?: number;
  marks?: boolean;
  dragMode?: 'step' | 'smooth-snap';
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
  const safeMax = Math.max(min, max);
  return Math.min(safeMax, Math.max(min, n));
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
    dragMode = 'smooth-snap',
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
  const [visualVal, setVisualVal] = useState<number | null>(null);
  const [visualRange, setVisualRange] = useState<SliderRangeValue | null>(null);

  const safeSpan = Math.max(max - min, 0.0001);
  const toPercent = (val: number) => clamp(((val - min) / safeSpan) * 100, 0, 100);

  const rawFromClientX = useCallback(
    (clientX: number) => {
      const rect = trackRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return min;
      const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
      return min + ratio * (max - min);
    },
    [max, min],
  );

  const commitAtClientX = useCallback(
    (clientX: number, thumb: 'single' | 'start' | 'end', commitSnap: boolean) => {
      const raw = rawFromClientX(clientX);
      const snapped = snapValue(raw, min, max, step);
      const useSmooth = dragMode === 'smooth-snap' && !commitSnap;

      if (props.range) {
        const [start, end] = props.value;
        if (thumb === 'start') {
          const clampedRaw = clamp(raw, min, end - minGap);
          if (useSmooth) {
            setVisualRange([clampedRaw, end]);
          } else {
            setVisualRange(null);
            props.onChange([Math.min(snapped, end - minGap), end]);
          }
        } else {
          const clampedRaw = clamp(raw, start + minGap, max);
          if (useSmooth) {
            setVisualRange([start, clampedRaw]);
          } else {
            setVisualRange(null);
            props.onChange([start, Math.max(snapped, start + minGap)]);
          }
        }
      } else {
        if (useSmooth) {
          setVisualVal(clamp(raw, min, max));
        } else {
          setVisualVal(null);
          props.onChange(snapped);
        }
      }
    },
    [dragMode, max, min, minGap, props, rawFromClientX, step],
  );

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    if (disabled) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    const clickVal = rawFromClientX(e.clientX);
    let thumb: 'single' | 'start' | 'end' = 'single';
    if (props.range) {
      const [start, end] = props.value;
      const distStart = Math.abs(clickVal - start);
      const distEnd = Math.abs(clickVal - end);
      if (distStart === distEnd) {
        thumb = clickVal >= end ? 'end' : 'start';
      } else {
        thumb = distStart < distEnd ? 'start' : 'end';
      }
    }
    activeThumbRef.current = thumb;
    setDragging(thumb);
    e.currentTarget.setPointerCapture(e.pointerId);
    commitAtClientX(e.clientX, thumb, dragMode === 'step');
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (disabled || !activeThumbRef.current) return;
    commitAtClientX(e.clientX, activeThumbRef.current, dragMode === 'step');
  }

  function handlePointerUp(e: PointerEvent<HTMLDivElement>) {
    const thumb = activeThumbRef.current;
    activeThumbRef.current = null;
    if (thumb && dragMode === 'smooth-snap') {
      commitAtClientX(e.clientX, thumb, true);
    }
    setVisualVal(null);
    setVisualRange(null);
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

  const displaySingleVal = props.range ? 0 : (visualVal ?? props.value);
  const displayRange: SliderRangeValue = props.range ? (visualRange ?? props.value) : [0, 0];
  const singlePct = props.range ? 0 : toPercent(displaySingleVal);
  const startPct = props.range ? toPercent(displayRange[0]) : 0;
  const endPct = props.range ? toPercent(displayRange[1]) : singlePct;
  const isDraggingAny = dragging !== null;

  const markStops = useMemo(() => {
    if (!marks) return [];
    const safeStep = step > 0 ? step : 1;
    const count = Math.floor((max - min) / safeStep);
    if (count > 0 && count <= 40) {
      return Array.from({ length: count + 1 }, (_, i) => clamp((i * safeStep) / safeSpan * 100, 0, 100));
    }
    return [0, 25, 50, 75, 100];
  }, [marks, max, min, safeSpan, step]);

  const tipEdgeClass = (pct: number) =>
    pct <= 6 ? 'left-0 translate-x-0' : pct >= 94 ? 'right-0 translate-x-0' : 'left-1/2 -translate-x-1/2';

  const rangeTooltipsMerged = props.range && endPct - startPct < 14;
  const anyRangeActive =
    valueLabelDisplay === 'always' || dragging !== null || focused !== null || hovered !== null;

  const showTip = (thumb: 'single' | 'start' | 'end') =>
    showValueLabel &&
    (valueLabelDisplay === 'always' ||
      dragging === thumb ||
      focused === thumb ||
      hovered === thumb);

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
            className={`absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] ${
              isDraggingAny ? '' : 'transition-[left,width] duration-150 ease-out'
            }`}
            style={{
              left: `${startPct}%`,
              width: `${Math.max(0, endPct - startPct)}%`,
            }}
          />

          {marks &&
            markStops.map((pct, i) => {
              const active = pct >= startPct - 0.1 && pct <= endPct + 0.1;
              return (
                <span
                  key={i}
                  className={`pointer-events-none absolute top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${
                    active ? 'bg-white/90 dark:bg-slate-950/80' : 'bg-slate-400/50 dark:bg-slate-600/70'
                  }`}
                  style={{ left: `${pct}%` }}
                />
              );
            })}
        </div>

        {props.range && showValueLabel && rangeTooltipsMerged && anyRangeActive && (
          <span
            style={{ left: `${(startPct + endPct) / 2}%` }}
            className="pointer-events-none absolute bottom-full z-20 mb-1 -translate-x-1/2 rounded-lg bg-slate-900 px-2 py-0.5 text-[11px] font-bold whitespace-nowrap text-white shadow-md dark:bg-white dark:text-slate-900"
          >
            {formatValue(Math.round(snapValue(displayRange[0], min, max, step) * 1000) / 1000)} –{' '}
            {formatValue(Math.round(snapValue(displayRange[1], min, max, step) * 1000) / 1000)}
          </span>
        )}

        {props.range ? (
          <>
            {(['start', 'end'] as const).map((thumb, idx) => {
              const val = props.value[idx];
              const pct = idx === 0 ? startPct : endPct;
              const isActive = dragging === thumb || focused === thumb || hovered === thumb;
              const tipVal = snapValue(displayRange[idx], min, max, step);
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
                  className={`absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-white shadow-sm outline-none dark:bg-slate-900 ${
                    isActive ? 'z-10' : 'z-0'
                  } ${
                    dragging === thumb
                      ? 'scale-110 ring-[6px] ring-primary/20'
                      : isActive
                        ? 'scale-105 ring-4 ring-primary/15'
                        : 'hover:scale-105'
                  } ${
                    isDraggingAny
                      ? 'transition-[transform,scale,box-shadow] duration-150'
                      : 'transition-[left,transform,scale,box-shadow] duration-150 ease-out'
                  }`}
                  style={{ left: `${pct}%` }}
                >
                  {!rangeTooltipsMerged && showTip(thumb) && (
                    <span
                      className={`pointer-events-none absolute bottom-full mb-2 rounded-lg bg-slate-900 px-2 py-0.5 text-[11px] font-bold whitespace-nowrap text-white shadow-md dark:bg-white dark:text-slate-900 ${tipEdgeClass(pct)}`}
                    >
                      {formatValue(tipVal)}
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
            className={`absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-white shadow-sm outline-none dark:bg-slate-900 ${
              dragging === 'single'
                ? 'scale-110 ring-[6px] ring-primary/20'
                : focused === 'single' || hovered === 'single'
                  ? 'scale-105 ring-4 ring-primary/15'
                  : 'hover:scale-105'
            } ${
              isDraggingAny
                ? 'transition-[transform,scale,box-shadow] duration-150'
                : 'transition-[left,transform,scale,box-shadow] duration-150 ease-out'
            }`}
            style={{ left: `${singlePct}%` }}
          >
            {showTip('single') && (
              <span
                className={`pointer-events-none absolute bottom-full mb-2 rounded-lg bg-slate-900 px-2 py-0.5 text-[11px] font-bold whitespace-nowrap text-white shadow-md dark:bg-white dark:text-slate-900 ${tipEdgeClass(singlePct)}`}
              >
                {formatValue(snapValue(displaySingleVal, min, max, step))}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
