import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Calendar, ChevronLeft, ChevronRight, Clock, X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import {
  POPOVER_EXIT_MS,
  getPopoverMotionClass,
  useAnimatedPresence,
} from '@/core/hooks/useAnimatedPresence';
import { Button } from '@/shared/components/Button';
import { TimePickerField } from '@/shared/components/TimePickerField';

export interface DatePickerProps {
  value: Date | null;
  onChange: (value: Date | null) => void;
  label?: string;
  placeholder?: string;
  enableTime?: boolean;
  showPresets?: boolean;
  placement?: 'auto' | 'top' | 'bottom';
  clearable?: boolean;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  className?: string;
}

type ViewMode = 'days' | 'months' | 'years';

function isValidDate(d: Date | null | undefined): d is Date {
  return d instanceof Date && !Number.isNaN(d.getTime());
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

function startOfDay(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false;
  return startOfDay(a) === startOfDay(b);
}

function buildCalendarDays(year: number, month: number): Date[] {
  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - startOffset);
  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
}

function formatDateDisplay(d: Date, enableTime: boolean): string {
  const datePart = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  return enableTime ? `${datePart} ${pad(d.getHours())}:${pad(d.getMinutes())}` : datePart;
}

export function DatePicker({
  value,
  onChange,
  label,
  placeholder,
  enableTime = false,
  showPresets = false,
  placement = 'auto',
  clearable = true,
  disabled = false,
  minDate,
  maxDate,
  className = '',
}: DatePickerProps) {
  const { lang, t } = useI18n();
  const safeValue = isValidDate(value) ? value : null;
  const [open, setOpen] = useState(false);
  const [openTop, setOpenTop] = useState(false);
  const { rendered, closing } = useAnimatedPresence(open, POPOVER_EXIT_MS);
  const [viewMode, setViewMode] = useState<ViewMode>('days');
  const [cursorYear, setCursorYear] = useState(() => (safeValue ?? new Date()).getFullYear());
  const [cursorMonth, setCursorMonth] = useState(() => (safeValue ?? new Date()).getMonth());
  const [hour, setHour] = useState(() => (safeValue ? safeValue.getHours() : 0));
  const [minute, setMinute] = useState(() => (safeValue ? safeValue.getMinutes() : 0));
  const hourRef = useRef(hour);
  const minuteRef = useRef(minute);
  hourRef.current = hour;
  minuteRef.current = minute;
  const [animDir, setAnimDir] = useState<'prev' | 'next' | null>(null);
  const [animKey, setAnimKey] = useState(0);
  const [popoverStyle, setPopoverStyle] = useState<CSSProperties>({});

  const triggerRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const locale = lang === 'vi' ? 'vi-VN' : 'en-US';
  const weekdays = useMemo(
    () => [
      t('date.wd_mon'),
      t('date.wd_tue'),
      t('date.wd_wed'),
      t('date.wd_thu'),
      t('date.wd_fri'),
      t('date.wd_sat'),
      t('date.wd_sun'),
    ],
    [t],
  );
  const presets = useMemo(
    () => [
      { id: 'today' as const, label: t('date.today') },
      { id: 'yesterday' as const, label: t('date.yesterday') },
      { id: 'last_7_days' as const, label: t('date.last_7_days') },
      { id: 'last_30_days' as const, label: t('date.last_30_days') },
    ],
    [t],
  );
  const monthNames = useMemo(
    () =>
      Array.from({ length: 12 }, (_, m) =>
        new Intl.DateTimeFormat(locale, { month: 'short' }).format(new Date(2024, m, 1)),
      ),
    [locale],
  );
  const currentMonthLabel = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, { month: 'long' }).format(
        new Date(cursorYear, cursorMonth, 1),
      ),
    [locale, cursorYear, cursorMonth],
  );

  const calendarDays = useMemo(
    () => buildCalendarDays(cursorYear, cursorMonth),
    [cursorYear, cursorMonth],
  );

  const yearBase = Math.floor(cursorYear / 12) * 12;
  const yearOptions = useMemo(
    () => Array.from({ length: 12 }, (_, i) => yearBase + i),
    [yearBase],
  );

  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = Math.min(320, vw - 16);
    const gap = 6;
    const spaceBelow = vh - rect.bottom - gap - 12;
    const spaceAbove = rect.top - gap - 12;
    const estHeight = (enableTime ? 405 : 340) + (showPresets ? 78 : 0);
    const shouldOpenTop =
      placement === 'top' ||
      (placement === 'auto' && spaceBelow < estHeight && spaceAbove > spaceBelow);
    const maxHeight = Math.max(220, shouldOpenTop ? spaceAbove : spaceBelow);
    setOpenTop(shouldOpenTop);
    setPopoverStyle({
      position: 'fixed',
      zIndex: 85,
      width: `${width}px`,
      maxWidth: 'calc(100vw - 16px)',
      maxHeight: `${maxHeight}px`,
      overflowY: 'auto',
      left: `${Math.max(8, Math.min(rect.left, vw - width - 8))}px`,
      ...(shouldOpenTop ? { bottom: `${vh - rect.top + gap}px` } : { top: `${rect.bottom + gap}px` }),
    });
  }, [enableTime, placement, showPresets]);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const base = safeValue ?? new Date();
    setCursorYear(base.getFullYear());
    setCursorMonth(base.getMonth());
    const initHour = safeValue ? safeValue.getHours() : 0;
    const initMinute = safeValue ? safeValue.getMinutes() : 0;
    setHour(initHour);
    setMinute(initMinute);
    hourRef.current = initHour;
    minuteRef.current = initMinute;
    setAnimDir(null);
    setViewMode('days');

    function handleOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (target instanceof Element && target.closest('[data-time-picker-popover="true"]')) {
        return;
      }
      if (!triggerRef.current?.contains(target) && !popoverRef.current?.contains(target)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (document.querySelector('[data-time-picker-popover="true"][data-state="open"]')) return;
        e.preventDefault();
        e.stopPropagation();
        if (viewMode !== 'days') {
          setViewMode('days');
          return;
        }
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    function handleScroll(e: Event) {
      if (
        e.target instanceof Node &&
        (popoverRef.current?.contains(e.target) ||
          (e.target instanceof Element && e.target.closest('[data-time-picker-popover="true"]')))
      ) {
        return;
      }
      updatePosition();
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey, true);
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', handleScroll, true);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey, true);
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [open, updatePosition, viewMode]);

  function isDateDisabled(d: Date): boolean {
    const dayTs = startOfDay(d);
    if (minDate && dayTs < startOfDay(minDate)) return true;
    if (maxDate && dayTs > startOfDay(maxDate)) return true;
    return false;
  }

  function isMonthDisabled(monthIdx: number): boolean {
    const firstTs = new Date(cursorYear, monthIdx, 1).getTime();
    const lastTs = new Date(cursorYear, monthIdx + 1, 0).getTime();
    if (minDate && lastTs < startOfDay(minDate)) return true;
    if (maxDate && firstTs > startOfDay(maxDate)) return true;
    return false;
  }

  function isYearDisabled(year: number): boolean {
    const firstTs = new Date(year, 0, 1).getTime();
    const lastTs = new Date(year, 11, 31).getTime();
    if (minDate && lastTs < startOfDay(minDate)) return true;
    if (maxDate && firstTs > startOfDay(maxDate)) return true;
    return false;
  }

  function stepHeader(dir: 'prev' | 'next') {
    setAnimDir(dir);
    setAnimKey((k) => k + 1);
    const delta = dir === 'prev' ? -1 : 1;
    if (viewMode === 'days') {
      const next = new Date(cursorYear, cursorMonth + delta, 1);
      setCursorYear(next.getFullYear());
      setCursorMonth(next.getMonth());
    } else if (viewMode === 'months') {
      setCursorYear((y) => y + delta);
    } else {
      setCursorYear((y) => y + delta * 12);
    }
  }

  function handlePreset(id: 'today' | 'yesterday' | 'last_7_days' | 'last_30_days') {
    const today = new Date();
    let target = new Date(today.getFullYear(), today.getMonth(), today.getDate(), hourRef.current, minuteRef.current, 0, 0);
    if (id === 'yesterday') target.setDate(target.getDate() - 1);
    else if (id === 'last_7_days') target.setDate(target.getDate() - 6);
    else if (id === 'last_30_days') target.setDate(target.getDate() - 29);

    if (minDate && startOfDay(target) < startOfDay(minDate)) {
      target = new Date(minDate.getFullYear(), minDate.getMonth(), minDate.getDate(), hourRef.current, minuteRef.current, 0, 0);
    }
    if (maxDate && startOfDay(target) > startOfDay(maxDate)) {
      target = new Date(maxDate.getFullYear(), maxDate.getMonth(), maxDate.getDate(), hourRef.current, minuteRef.current, 0, 0);
    }
    setCursorYear(target.getFullYear());
    setCursorMonth(target.getMonth());
    setViewMode('days');
    onChange(target);
    if (!enableTime) setOpen(false);
  }

  function handlePickDay(day: Date) {
    if (isDateDisabled(day)) return;
    const next = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour, minute, 0, 0);
    onChange(next);
    if (!enableTime) {
      setOpen(false);
    }
  }

  function handleConfirmTime() {
    if (!safeValue) return;
    const next = new Date(safeValue);
    next.setHours(hourRef.current, minuteRef.current, 0, 0);
    onChange(next);
    setOpen(false);
  }

  return (
    <div className={`${label ? 'form-field' : 'w-full'} select-none ${className}`.trim()}>
      {label && <span className="form-label">{label}</span>}

      <div
        ref={triggerRef}
        role="button"
        tabIndex={disabled ? -1 : 0}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            setOpen((prev) => !prev);
          }
        }}
        className={`form-input flex cursor-pointer items-center justify-between !py-0 select-none ${
          disabled ? 'pointer-events-none opacity-50' : ''
        } ${open ? '!border-primary ring-1 ring-primary/20' : ''}`}
      >
        <span
          className={`truncate select-none ${
            !value ? 'font-normal text-slate-400 dark:text-slate-500' : ''
          }`}
        >
          {safeValue ? formatDateDisplay(safeValue, enableTime) : placeholder ?? t('date.select')}
        </span>
        <div className="ml-2 flex shrink-0 items-center gap-1.5">
          {safeValue && clearable && !disabled && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange(null);
              }}
              aria-label={t('date.clear')}
              className="flex h-5 w-5 cursor-pointer items-center justify-center rounded text-slate-400 transition-[transform,scale,background-color] duration-150 hover:bg-slate-200/90 hover:text-slate-800 active:scale-95 dark:hover:bg-slate-800/90 dark:hover:text-white"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          )}
          <Calendar className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" strokeWidth={2} />
        </div>
      </div>

      {rendered &&
        createPortal(
          <div
            ref={popoverRef}
            aria-hidden={closing || undefined}
            data-state={closing ? 'closing' : 'open'}
            style={popoverStyle}
            className={`glass-popover custom-scrollbar flex flex-col gap-3 overscroll-contain rounded-xl p-4 select-none ${getPopoverMotionClass(
              openTop ? 'top' : 'bottom',
              closing,
            )}`}
          >
            {showPresets && (
              <div className="grid grid-cols-2 gap-1.5 border-b border-slate-100 pb-3 dark:border-slate-800/60">
                {presets.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handlePreset(p.id)}
                    className="cursor-pointer rounded-xl border border-slate-200/60 bg-slate-100 px-2 py-1.5 text-center text-xs font-semibold text-slate-600 transition-[background-color,transform,scale] duration-150 hover:text-primary active:scale-95 dark:border-slate-700/60 dark:bg-slate-800/60 dark:text-slate-300"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => stepHeader('prev')}
                aria-label={t('common.previous')}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-[transform,scale,background-color] duration-150 hover:bg-slate-100 hover:text-primary active:scale-90 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={2} />
              </button>

              <div className="flex items-center gap-1">
                {viewMode === 'days' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setViewMode('months')}
                      className="cursor-pointer rounded-lg px-2 py-1 text-sm font-extrabold text-slate-800 transition-[transform,scale,background-color] duration-150 hover:bg-slate-100 hover:text-primary active:scale-95 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      {currentMonthLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('years')}
                      className="cursor-pointer rounded-lg px-2 py-1 text-sm font-extrabold text-slate-800 transition-[transform,scale,background-color] duration-150 hover:bg-slate-100 hover:text-primary active:scale-95 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      {cursorYear}
                    </button>
                  </>
                )}
                {viewMode === 'months' && (
                  <button
                    type="button"
                    onClick={() => setViewMode('years')}
                    className="cursor-pointer rounded-lg px-2.5 py-1 text-sm font-extrabold text-slate-800 transition-[transform,scale,background-color] duration-150 hover:bg-slate-100 hover:text-primary active:scale-95 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {cursorYear}
                  </button>
                )}
                {viewMode === 'years' && (
                  <span className="px-2.5 py-1 text-sm font-extrabold text-slate-800 dark:text-slate-200">
                    {yearBase} – {yearBase + 11}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => stepHeader('next')}
                aria-label={t('common.next')}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-[transform,scale,background-color] duration-150 hover:bg-slate-100 hover:text-primary active:scale-90 dark:hover:bg-slate-800"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>

            {viewMode === 'days' && (
              <div>
                <div className="mb-1.5 grid grid-cols-7 gap-0.5 text-center">
                  {weekdays.map((wd) => (
                    <span key={wd} className="py-1 text-xs font-bold text-primary/75">
                      {wd}
                    </span>
                  ))}
                </div>
                <div
                  key={animKey}
                  className={`grid grid-cols-7 gap-0.5 ${
                    animDir === 'prev'
                      ? 'animate-calendar-prev'
                      : animDir === 'next'
                        ? 'animate-calendar-next'
                        : ''
                  }`}
                >
                  {calendarDays.map((day) => {
                    const selected = isSameDay(day, value);
                    const inMonth = day.getMonth() === cursorMonth;
                    const dayDisabled = isDateDisabled(day);
                    return (
                      <button
                        key={day.getTime()}
                        type="button"
                        disabled={dayDisabled}
                        onClick={() => handlePickDay(day)}
                        className={`flex aspect-square w-full items-center justify-center rounded-full text-sm font-bold transition-[transform,scale,background-color,box-shadow] duration-150 ${
                          selected
                            ? 'bg-primary font-extrabold text-white shadow-md shadow-primary/30'
                            : inMonth
                              ? 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                              : 'text-slate-300 hover:bg-slate-100 dark:text-slate-600 dark:hover:bg-slate-800'
                        } ${dayDisabled ? 'pointer-events-none opacity-30' : 'cursor-pointer'}`}
                      >
                        {day.getDate()}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {viewMode === 'months' && (
              <div key={animKey} className="grid grid-cols-3 gap-2 py-1">
                {monthNames.map((mLabel, mIdx) => {
                  const active = mIdx === cursorMonth;
                  const mDisabled = isMonthDisabled(mIdx);
                  return (
                    <button
                      key={mIdx}
                      type="button"
                      disabled={mDisabled}
                      onClick={() => {
                        setCursorMonth(mIdx);
                        setViewMode('days');
                      }}
                      className={`flex h-11 items-center justify-center rounded-xl text-sm font-bold transition-[transform,scale,background-color,box-shadow] duration-150 ${
                        active
                          ? 'bg-primary font-extrabold text-white shadow-md shadow-primary/30'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                      } ${mDisabled ? 'pointer-events-none opacity-30' : 'cursor-pointer'}`}
                    >
                      {mLabel}
                    </button>
                  );
                })}
              </div>
            )}

            {viewMode === 'years' && (
              <div key={animKey} className="grid grid-cols-3 gap-2 py-1">
                {yearOptions.map((y) => {
                  const active = y === cursorYear;
                  const yDisabled = isYearDisabled(y);
                  return (
                    <button
                      key={y}
                      type="button"
                      disabled={yDisabled}
                      onClick={() => {
                        setCursorYear(y);
                        setViewMode('months');
                      }}
                      className={`flex h-11 items-center justify-center rounded-xl text-sm font-bold transition-[transform,scale,background-color,box-shadow] duration-150 ${
                        active
                          ? 'bg-primary font-extrabold text-white shadow-md shadow-primary/30'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                      } ${yDisabled ? 'pointer-events-none opacity-30' : 'cursor-pointer'}`}
                    >
                      {y}
                    </button>
                  );
                })}
              </div>
            )}

            {enableTime && (
              <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800/60">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                  <Clock className="h-3.5 w-3.5 text-primary" strokeWidth={2} />
                  <TimePickerField
                    compact
                    value={`${pad(hour)}:${pad(minute)}`}
                    onChange={(next) => {
                      const [hStr = '0', mStr = '0'] = next.split(':');
                      const nh = Number.parseInt(hStr, 10) || 0;
                      const nm = Number.parseInt(mStr, 10) || 0;
                      hourRef.current = nh;
                      minuteRef.current = nm;
                      setHour(nh);
                      setMinute(nm);
                    }}
                  />
                </div>
                <Button variant="primary" size="sm" disabled={!safeValue} onClick={handleConfirmTime}>
                  {t('common.done')}
                </Button>
              </div>
            )}
          </div>,
          document.body,
        )}
    </div>
  );
}
