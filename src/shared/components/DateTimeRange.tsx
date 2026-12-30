import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Calendar, ChevronLeft, ChevronRight, Clock, Info, X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import {
  POPOVER_EXIT_MS,
  getPopoverMotionClass,
  useAnimatedPresence,
} from '@/core/hooks/useAnimatedPresence';
import {
  buildCalendarDays,
  canStepCalendar,
  formatDateDisplay,
  getDateConstraintHint,
  getDisabledDayTitle,
  getDisabledMonthTitle,
  getDisabledYearTitle,
  getInitialCalendarDate,
  getPresetDateRange,
  isDayOutOfBounds,
  isMonthOutOfBounds,
  isPresetRangeOutOfBounds,
  isValidDate,
  isYearOutOfBounds,
  normalizeDateBound,
  pad2,
  startOfDay,
  type CalendarViewMode,
  type DatePresetId,
} from '@/core/utils/date.utils';
import { Button } from '@/shared/components/Button';
import { TimePickerField } from '@/shared/components/TimePickerField';

export interface DateRangeValue {
  startDate: Date | null;
  endDate: Date | null;
}

export interface DateTimeRangeProps {
  value: DateRangeValue;
  onChange: (value: DateRangeValue) => void;
  label?: string;
  placeholder?: string;
  showTime?: boolean;
  showPresets?: boolean;
  placement?: 'auto' | 'top' | 'bottom';
  clearable?: boolean;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  className?: string;
}

export function DateTimeRange({
  value,
  onChange,
  label,
  placeholder,
  showTime = false,
  showPresets = false,
  placement = 'auto',
  clearable = true,
  disabled = false,
  minDate,
  maxDate,
  className = '',
}: DateTimeRangeProps) {
  const { lang, t } = useI18n();
  const safeStartValue = isValidDate(value.startDate) ? value.startDate : null;
  const safeEndValue = isValidDate(value.endDate) ? value.endDate : null;
  const safeMinDate = normalizeDateBound(minDate);
  const safeMaxDate = normalizeDateBound(maxDate);
  const [open, setOpen] = useState(false);
  const [openTop, setOpenTop] = useState(false);
  const { rendered, closing } = useAnimatedPresence(open, POPOVER_EXIT_MS);
  const [viewMode, setViewMode] = useState<CalendarViewMode>('days');
  const [cursorYear, setCursorYear] = useState(
    () => getInitialCalendarDate(safeStartValue, safeMinDate, safeMaxDate).getFullYear(),
  );
  const [cursorMonth, setCursorMonth] = useState(
    () => getInitialCalendarDate(safeStartValue, safeMinDate, safeMaxDate).getMonth(),
  );
  const [tempStart, setTempStart] = useState<Date | null>(safeStartValue);
  const [tempEnd, setTempEnd] = useState<Date | null>(safeEndValue);
  const [hoverDay, setHoverDay] = useState<Date | null>(null);
  const [startHour, setStartHour] = useState(0);
  const [startMinute, setStartMinute] = useState(0);
  const [endHour, setEndHour] = useState(23);
  const [endMinute, setEndMinute] = useState(59);
  const startHourRef = useRef(0);
  const startMinuteRef = useRef(0);
  const endHourRef = useRef(23);
  const endMinuteRef = useRef(59);
  const safeStartRef = useRef(safeStartValue);
  const safeEndRef = useRef(safeEndValue);
  const safeMinDateRef = useRef(safeMinDate);
  const safeMaxDateRef = useRef(safeMaxDate);
  safeStartRef.current = safeStartValue;
  safeEndRef.current = safeEndValue;
  safeMinDateRef.current = safeMinDate;
  safeMaxDateRef.current = safeMaxDate;
  const [animDir, setAnimDir] = useState<'prev' | 'next' | null>(null);
  const [animKey, setAnimKey] = useState(0);
  const [activePreset, setActivePreset] = useState<string | null>(null);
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
  const monthNames = useMemo(
    () =>
      Array.from({ length: 12 }, (_, m) =>
        new Intl.DateTimeFormat(locale, { month: 'short' }).format(new Date(2024, m, 1)),
      ),
    [locale],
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

  const hasConstraint = Boolean(safeMinDate || safeMaxDate);
  const constraintHint = useMemo(
    () => getDateConstraintHint(safeMinDate, safeMaxDate, t),
    [safeMinDate?.getTime(), safeMaxDate?.getTime(), t],
  );
  const canStepPrev = canStepCalendar(
    viewMode,
    cursorYear,
    cursorMonth,
    'prev',
    safeMinDate,
    safeMaxDate,
  );
  const canStepNext = canStepCalendar(
    viewMode,
    cursorYear,
    cursorMonth,
    'next',
    safeMinDate,
    safeMaxDate,
  );
  const cursorMonthOutOfBounds =
    hasConstraint &&
    !constraintHint?.invalid &&
    isMonthOutOfBounds(cursorYear, cursorMonth, safeMinDate, safeMaxDate);
  const jumpTargetDate = cursorMonthOutOfBounds
    ? getInitialCalendarDate(null, safeMinDate, safeMaxDate)
    : null;

  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = Math.min(showTime ? 344 : 320, vw - 16);
    const gap = 6;
    const spaceBelow = vh - rect.bottom - gap - 12;
    const spaceAbove = rect.top - gap - 12;
    const estHeight =
      (showTime ? (showPresets ? 460 : 420) : showPresets ? 390 : 350) +
      (hasConstraint ? 36 : 0);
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
  }, [hasConstraint, placement, showPresets, showTime]);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const initStart = safeStartRef.current;
    const initEnd = safeEndRef.current;
    const sh = initStart ? initStart.getHours() : 0;
    const sm = initStart ? initStart.getMinutes() : 0;
    const eh = initEnd ? initEnd.getHours() : 23;
    const em = initEnd ? initEnd.getMinutes() : 59;
    setTempStart(initStart);
    setTempEnd(initEnd);
    setStartHour(sh);
    setStartMinute(sm);
    setEndHour(eh);
    setEndMinute(em);
    startHourRef.current = sh;
    startMinuteRef.current = sm;
    endHourRef.current = eh;
    endMinuteRef.current = em;
    const base = getInitialCalendarDate(
      initStart,
      safeMinDateRef.current,
      safeMaxDateRef.current,
    );
    setCursorYear(base.getFullYear());
    setCursorMonth(base.getMonth());
    setAnimDir(null);
    setActivePreset(null);
    setHoverDay(null);
    setViewMode('days');
  }, [open]);

  useEffect(() => {
    if (!open) return;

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

  function stepHeader(dir: 'prev' | 'next') {
    if (dir === 'prev' && !canStepPrev) return;
    if (dir === 'next' && !canStepNext) return;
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

  function handlePreset(id: DatePresetId) {
    if (isPresetRangeOutOfBounds(id, safeMinDate, safeMaxDate)) return;
    let { start, end } = getPresetDateRange(id);

    if (safeMinDate && startOfDay(start) < startOfDay(safeMinDate)) {
      start = new Date(safeMinDate.getFullYear(), safeMinDate.getMonth(), safeMinDate.getDate());
    }
    if (safeMaxDate && startOfDay(end) > startOfDay(safeMaxDate)) {
      end = new Date(
        safeMaxDate.getFullYear(),
        safeMaxDate.getMonth(),
        safeMaxDate.getDate(),
        23,
        59,
        0,
        0,
      );
    }
    if (startOfDay(end) < startOfDay(start)) {
      start = new Date(end.getFullYear(), end.getMonth(), end.getDate(), 0, 0, 0, 0);
    }
    setStartHour(0);
    setStartMinute(0);
    setEndHour(23);
    setEndMinute(59);
    startHourRef.current = 0;
    startMinuteRef.current = 0;
    endHourRef.current = 23;
    endMinuteRef.current = 59;
    setTempStart(start);
    setTempEnd(end);
    setActivePreset(id);
    setCursorYear(start.getFullYear());
    setCursorMonth(start.getMonth());
    setViewMode('days');
  }

  function handleSelectDay(day: Date) {
    if (isDayOutOfBounds(day, safeMinDate, safeMaxDate)) return;
    setActivePreset(null);
    if (!tempStart || (tempStart && tempEnd)) {
      setTempStart(day);
      setTempEnd(null);
      return;
    }
    if (startOfDay(day) < startOfDay(tempStart)) {
      setTempEnd(tempStart);
      setTempStart(day);
    } else {
      setTempEnd(day);
    }
  }

  function handleJumpToValid() {
    if (!jumpTargetDate) return;
    setAnimDir(
      startOfDay(jumpTargetDate) < new Date(cursorYear, cursorMonth, 1).getTime() ? 'prev' : 'next',
    );
    setAnimKey((k) => k + 1);
    setCursorYear(jumpTargetDate.getFullYear());
    setCursorMonth(jumpTargetDate.getMonth());
    setViewMode('days');
  }

  function handleApply() {
    if (!tempStart) return;
    let s = new Date(
      tempStart.getFullYear(),
      tempStart.getMonth(),
      tempStart.getDate(),
      showTime ? startHourRef.current : 0,
      showTime ? startMinuteRef.current : 0,
      0,
      0,
    );
    const rawEnd = tempEnd ?? tempStart;
    let e = new Date(
      rawEnd.getFullYear(),
      rawEnd.getMonth(),
      rawEnd.getDate(),
      showTime ? endHourRef.current : 23,
      showTime ? endMinuteRef.current : 59,
      0,
      0,
    );
    if (s.getTime() > e.getTime()) {
      const tmp = s;
      s = e;
      e = tmp;
    }
    onChange({ startDate: s, endDate: e });
    setOpen(false);
  }

  const displayValue = useMemo(() => {
    if (!safeStartValue) return '';
    if (!safeEndValue) return formatDateDisplay(safeStartValue, showTime);
    return `${formatDateDisplay(safeStartValue, showTime)} – ${formatDateDisplay(safeEndValue, showTime)}`;
  }, [safeStartValue, safeEndValue, showTime]);

  const effectiveEnd = tempEnd ?? (tempStart && hoverDay ? hoverDay : null);
  const rangeStartTs =
    tempStart && effectiveEnd ? Math.min(startOfDay(tempStart), startOfDay(effectiveEnd)) : null;
  const rangeEndTs =
    tempStart && effectiveEnd ? Math.max(startOfDay(tempStart), startOfDay(effectiveEnd)) : null;

  return (
    <div className={`${label ? 'form-field' : 'relative w-full'} select-none ${className}`.trim()}>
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
            !displayValue ? 'font-normal text-slate-400 dark:text-slate-500' : ''
          }`}
        >
          {displayValue || placeholder || t('date.select_range')}
        </span>

        <div className="ml-2 flex shrink-0 items-center gap-1.5">
          {safeStartValue && clearable && !disabled && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActivePreset(null);
                onChange({ startDate: null, endDate: null });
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
            className={`glass-popover custom-scrollbar flex flex-col gap-3.5 overscroll-contain rounded-xl p-4 select-none ${getPopoverMotionClass(
              openTop ? 'top' : 'bottom',
              closing,
            )}`}
          >
            {showPresets && (
              <div className="grid grid-cols-2 gap-2 border-b border-slate-100 pb-3 dark:border-slate-800/60">
                {presets.map((p) => {
                  const active = activePreset === p.id;
                  const pDisabled = isPresetRangeOutOfBounds(p.id, safeMinDate, safeMaxDate);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      aria-disabled={pDisabled || undefined}
                      title={pDisabled ? t('date.preset_out_of_range') : undefined}
                      onClick={() => !pDisabled && handlePreset(p.id)}
                      className={`rounded-xl border px-2 py-1.5 text-center text-xs transition-[transform,scale,background-color,box-shadow] duration-150 ${
                        pDisabled
                          ? 'cursor-not-allowed border-slate-200/60 bg-slate-100 font-semibold text-slate-500 line-through opacity-40 dark:border-slate-700/60 dark:bg-slate-800/60 dark:text-slate-400'
                          : active
                            ? 'cursor-pointer border-transparent bg-primary font-bold text-white shadow-sm shadow-primary/20'
                            : 'cursor-pointer border-slate-200/60 bg-slate-100 font-semibold text-slate-600 hover:text-primary dark:border-slate-700/60 dark:bg-slate-800/60 dark:text-slate-300'
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            )}

            <div>
              <div className="mb-3 flex items-center justify-between">
                <button
                  type="button"
                  disabled={!canStepPrev}
                  onClick={() => stepHeader('prev')}
                  aria-label={t('common.previous')}
                  className={`flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition-[transform,scale,background-color] duration-150 ${
                    canStepPrev
                      ? 'cursor-pointer hover:bg-slate-100 hover:text-primary active:scale-90 dark:hover:bg-slate-800'
                      : 'cursor-not-allowed opacity-30'
                  }`}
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
                  disabled={!canStepNext}
                  onClick={() => stepHeader('next')}
                  aria-label={t('common.next')}
                  className={`flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition-[transform,scale,background-color] duration-150 ${
                    canStepNext
                      ? 'cursor-pointer hover:bg-slate-100 hover:text-primary active:scale-90 dark:hover:bg-slate-800'
                      : 'cursor-not-allowed opacity-30'
                  }`}
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>

              {viewMode === 'days' && (
                <>
                  <div className="mb-1.5 grid grid-cols-7 gap-0.5 text-center">
                    {weekdays.map((wd) => (
                      <span key={wd} className="py-1 text-xs font-bold text-primary/75">
                        {wd}
                      </span>
                    ))}
                  </div>

                  <div
                    key={animKey}
                    onMouseLeave={() => setHoverDay(null)}
                    className={`grid grid-cols-7 gap-y-0.5 ${
                      animDir === 'prev'
                        ? 'animate-calendar-prev'
                        : animDir === 'next'
                          ? 'animate-calendar-next'
                          : ''
                    }`}
                  >
                    {calendarDays.map((day) => {
                      const ts = startOfDay(day);
                      const isStart = rangeStartTs !== null && ts === rangeStartTs;
                      const isEnd = rangeEndTs !== null && ts === rangeEndTs;
                      const inBetween =
                        rangeStartTs !== null &&
                        rangeEndTs !== null &&
                        ts > rangeStartTs &&
                        ts < rangeEndTs;
                      const inMonth = day.getMonth() === cursorMonth;
                      const dayDisabled = isDayOutOfBounds(day, safeMinDate, safeMaxDate);
                      const disabledTitle = dayDisabled
                        ? getDisabledDayTitle(day, safeMinDate, safeMaxDate, t)
                        : undefined;
                      const showStrip =
                        rangeStartTs !== null &&
                        rangeEndTs !== null &&
                        rangeStartTs !== rangeEndTs &&
                        (inBetween || isStart || isEnd);

                      return (
                        <div key={day.getTime()} className="relative flex aspect-square w-full items-center justify-center">
                          {showStrip && (
                            <div
                              className={`absolute inset-y-1 z-0 bg-primary/12 ${
                                isStart ? 'left-1/2 right-0' : isEnd ? 'left-0 right-1/2' : 'inset-x-0'
                              }`}
                            />
                          )}
                          <button
                            type="button"
                            aria-disabled={dayDisabled || undefined}
                            title={disabledTitle}
                            onClick={() => handleSelectDay(day)}
                            onMouseEnter={() => {
                              if (!dayDisabled && tempStart && !tempEnd) setHoverDay(day);
                            }}
                            className={`relative z-10 flex h-full w-full items-center justify-center rounded-full text-sm font-bold transition-[transform,scale,background-color,box-shadow] duration-150 ${
                              isStart || isEnd
                                ? 'bg-primary font-extrabold text-white shadow-md shadow-primary/30'
                                : dayDisabled
                                  ? inMonth
                                    ? 'cursor-not-allowed text-slate-400/70 line-through decoration-slate-400/70 dark:text-slate-600 dark:decoration-slate-500/70'
                                    : 'cursor-not-allowed text-slate-300/60 line-through decoration-slate-300/70 dark:text-slate-700/70 dark:decoration-slate-600/70'
                                  : inBetween
                                    ? 'cursor-pointer text-primary'
                                    : inMonth
                                      ? 'cursor-pointer text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                                      : 'cursor-pointer text-slate-300 hover:bg-slate-100 dark:text-slate-600 dark:hover:bg-slate-800'
                            }`}
                          >
                            {day.getDate()}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {viewMode === 'months' && (
                <div key={animKey} className="grid grid-cols-3 gap-2 py-1">
                  {monthNames.map((mLabel, mIdx) => {
                    const active = mIdx === cursorMonth;
                    const mDisabled = isMonthOutOfBounds(cursorYear, mIdx, safeMinDate, safeMaxDate);
                    const disabledTitle = mDisabled
                      ? getDisabledMonthTitle(cursorYear, mIdx, safeMinDate, safeMaxDate, t)
                      : undefined;
                    return (
                      <button
                        key={mIdx}
                        type="button"
                        aria-disabled={mDisabled || undefined}
                        title={disabledTitle}
                        onClick={() => {
                          if (mDisabled) return;
                          setCursorMonth(mIdx);
                          setViewMode('days');
                        }}
                        className={`flex h-11 items-center justify-center rounded-xl text-sm font-bold transition-[transform,scale,background-color,box-shadow] duration-150 ${
                          active && !mDisabled
                            ? 'cursor-pointer bg-primary font-extrabold text-white shadow-md shadow-primary/30'
                            : mDisabled
                              ? 'cursor-not-allowed text-slate-400/70 line-through decoration-slate-400/60 opacity-60 dark:text-slate-600'
                              : 'cursor-pointer text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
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
                    const yDisabled = isYearOutOfBounds(y, safeMinDate, safeMaxDate);
                    const disabledTitle = yDisabled
                      ? getDisabledYearTitle(y, safeMinDate, safeMaxDate, t)
                      : undefined;
                    return (
                      <button
                        key={y}
                        type="button"
                        aria-disabled={yDisabled || undefined}
                        title={disabledTitle}
                        onClick={() => {
                          if (yDisabled) return;
                          setCursorYear(y);
                          setViewMode('months');
                        }}
                        className={`flex h-11 items-center justify-center rounded-xl text-sm font-bold transition-[transform,scale,background-color,box-shadow] duration-150 ${
                          active && !yDisabled
                            ? 'cursor-pointer bg-primary font-extrabold text-white shadow-md shadow-primary/30'
                            : yDisabled
                              ? 'cursor-not-allowed text-slate-400/70 line-through decoration-slate-400/60 opacity-60 dark:text-slate-600'
                              : 'cursor-pointer text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        {y}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {constraintHint && (
              <div
                className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold ${
                  constraintHint.invalid
                    ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                    : 'bg-slate-100/80 text-slate-500 dark:bg-slate-800/60 dark:text-slate-400'
                }`}
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <Info
                    className={`h-3 w-3 shrink-0 ${constraintHint.invalid ? 'text-amber-600 dark:text-amber-400' : 'text-primary'}`}
                    strokeWidth={2}
                  />
                  <span className="truncate">{constraintHint.text}</span>
                </span>
                {jumpTargetDate && (
                  <button
                    type="button"
                    onClick={handleJumpToValid}
                    className="shrink-0 cursor-pointer whitespace-nowrap font-bold text-primary hover:underline"
                  >
                    {t('date.jump_to_month').replace(
                      '{month}',
                      `${pad2(jumpTargetDate.getMonth() + 1)}/${jumpTargetDate.getFullYear()}`,
                    )}
                  </button>
                )}
              </div>
            )}

            {showTime && (
              <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 dark:border-slate-800/60">
                <div className="space-y-1.5">
                  <span className="flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    <Clock className="h-3 w-3 text-primary" strokeWidth={2} />
                    {t('date.start_time')}
                  </span>
                  <TimePickerField
                    compact
                    value={`${pad2(startHour)}:${pad2(startMinute)}`}
                    onChange={(next) => {
                      const [hStr = '0', mStr = '0'] = next.split(':');
                      const nh = Number.parseInt(hStr, 10) || 0;
                      const nm = Number.parseInt(mStr, 10) || 0;
                      startHourRef.current = nh;
                      startMinuteRef.current = nm;
                      setStartHour(nh);
                      setStartMinute(nm);
                    }}
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    <Clock className="h-3 w-3 text-primary" strokeWidth={2} />
                    {t('date.end_time')}
                  </span>
                  <TimePickerField
                    compact
                    value={`${pad2(endHour)}:${pad2(endMinute)}`}
                    onChange={(next) => {
                      const [hStr = '0', mStr = '0'] = next.split(':');
                      const nh = Number.parseInt(hStr, 10) || 0;
                      const nm = Number.parseInt(mStr, 10) || 0;
                      endHourRef.current = nh;
                      endMinuteRef.current = nm;
                      setEndHour(nh);
                      setEndMinute(nm);
                    }}
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-3 dark:border-slate-800/60">
              <Button variant="cancel" size="sm" onClick={() => setOpen(false)}>
                {t('common.cancel')}
              </Button>
              <Button variant="primary" size="sm" disabled={!tempStart} onClick={handleApply}>
                {t('common.apply')}
              </Button>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
