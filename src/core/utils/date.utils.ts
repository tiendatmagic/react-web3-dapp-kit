export type CalendarViewMode = 'days' | 'months' | 'years';
export type DatePresetId = 'today' | 'yesterday' | 'last_7_days' | 'last_30_days';

export function isValidDate(d: Date | null | undefined): d is Date {
  return d instanceof Date && !Number.isNaN(d.getTime());
}

export function normalizeDateBound(d: Date | undefined): Date | undefined {
  return isValidDate(d) ? d : undefined;
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function startOfDay(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

export function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false;
  return startOfDay(a) === startOfDay(b);
}

export function formatDateShort(d: Date): string {
  return `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()}`;
}

export function formatDateDisplay(d: Date, showTime: boolean): string {
  const datePart = formatDateShort(d);
  return showTime ? `${datePart} ${pad2(d.getHours())}:${pad2(d.getMinutes())}` : datePart;
}

export function buildCalendarDays(year: number, month: number): Date[] {
  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - startOffset);
  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
}

export function isInvalidDateRange(minDate?: Date, maxDate?: Date): boolean {
  if (!minDate || !maxDate) return false;
  return startOfDay(minDate) > startOfDay(maxDate);
}

export function isDayOutOfBounds(d: Date, minDate?: Date, maxDate?: Date): boolean {
  const dayTs = startOfDay(d);
  if (minDate && dayTs < startOfDay(minDate)) return true;
  if (maxDate && dayTs > startOfDay(maxDate)) return true;
  return false;
}

export function isMonthOutOfBounds(
  year: number,
  monthIdx: number,
  minDate?: Date,
  maxDate?: Date,
): boolean {
  if (isInvalidDateRange(minDate, maxDate)) return true;
  const firstTs = new Date(year, monthIdx, 1).getTime();
  const lastTs = new Date(year, monthIdx + 1, 0).getTime();
  if (minDate && lastTs < startOfDay(minDate)) return true;
  if (maxDate && firstTs > startOfDay(maxDate)) return true;
  return false;
}

export function isYearOutOfBounds(year: number, minDate?: Date, maxDate?: Date): boolean {
  if (isInvalidDateRange(minDate, maxDate)) return true;
  const firstTs = new Date(year, 0, 1).getTime();
  const lastTs = new Date(year, 11, 31).getTime();
  if (minDate && lastTs < startOfDay(minDate)) return true;
  if (maxDate && firstTs > startOfDay(maxDate)) return true;
  return false;
}

export function canStepCalendar(
  viewMode: CalendarViewMode,
  cursorYear: number,
  cursorMonth: number,
  dir: 'prev' | 'next',
  minDate?: Date,
  maxDate?: Date,
): boolean {
  if (isInvalidDateRange(minDate, maxDate)) return false;
  if (viewMode === 'days') {
    if (dir === 'prev') {
      return minDate ? new Date(cursorYear, cursorMonth, 0).getTime() >= startOfDay(minDate) : true;
    }
    return maxDate ? new Date(cursorYear, cursorMonth + 1, 1).getTime() <= startOfDay(maxDate) : true;
  }
  if (viewMode === 'months') {
    if (dir === 'prev') {
      return minDate ? new Date(cursorYear - 1, 11, 31).getTime() >= startOfDay(minDate) : true;
    }
    return maxDate ? new Date(cursorYear + 1, 0, 1).getTime() <= startOfDay(maxDate) : true;
  }
  const yearBase = Math.floor(cursorYear / 12) * 12;
  if (dir === 'prev') {
    return minDate ? new Date(yearBase - 1, 11, 31).getTime() >= startOfDay(minDate) : true;
  }
  return maxDate ? new Date(yearBase + 12, 0, 1).getTime() <= startOfDay(maxDate) : true;
}

export function getInitialCalendarDate(
  preferred: Date | null,
  minDate?: Date,
  maxDate?: Date,
): Date {
  const fallback = preferred && isValidDate(preferred) ? preferred : new Date();
  if (isInvalidDateRange(minDate, maxDate)) return fallback;
  const ts = startOfDay(fallback);
  if (minDate && ts < startOfDay(minDate)) {
    return new Date(minDate.getFullYear(), minDate.getMonth(), minDate.getDate());
  }
  if (maxDate && ts > startOfDay(maxDate)) {
    return new Date(maxDate.getFullYear(), maxDate.getMonth(), maxDate.getDate());
  }
  return fallback;
}

export function getSinglePresetDate(id: DatePresetId, hour = 0, minute = 0): Date {
  const today = new Date();
  const target = new Date(today.getFullYear(), today.getMonth(), today.getDate(), hour, minute, 0, 0);
  if (id === 'yesterday') target.setDate(target.getDate() - 1);
  else if (id === 'last_7_days') target.setDate(target.getDate() - 6);
  else if (id === 'last_30_days') target.setDate(target.getDate() - 29);
  return target;
}

export function getPresetDateRange(id: DatePresetId): { start: Date; end: Date } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(today);
  let end = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 0, 0);

  if (id === 'yesterday') {
    start.setDate(today.getDate() - 1);
    end = new Date(start.getFullYear(), start.getMonth(), start.getDate(), 23, 59, 0, 0);
  } else if (id === 'last_7_days') {
    start.setDate(today.getDate() - 6);
  } else if (id === 'last_30_days') {
    start.setDate(today.getDate() - 29);
  }
  return { start, end };
}

export function isPresetRangeOutOfBounds(
  id: DatePresetId,
  minDate?: Date,
  maxDate?: Date,
): boolean {
  if (isInvalidDateRange(minDate, maxDate)) return true;
  const { start, end } = getPresetDateRange(id);
  if (minDate && startOfDay(end) < startOfDay(minDate)) return true;
  if (maxDate && startOfDay(start) > startOfDay(maxDate)) return true;
  return false;
}

export function getDateConstraintHint(
  minDate: Date | undefined,
  maxDate: Date | undefined,
  t: (key: string) => string,
): { text: string; invalid: boolean } | null {
  if (!minDate && !maxDate) return null;
  if (isInvalidDateRange(minDate, maxDate)) {
    return { text: t('date.no_available_dates'), invalid: true };
  }
  if (minDate && maxDate) {
    return {
      text: t('date.allowed_range')
        .replace('{min}', formatDateShort(minDate))
        .replace('{max}', formatDateShort(maxDate)),
      invalid: false,
    };
  }
  if (minDate) {
    return {
      text: t('date.allowed_from').replace('{min}', formatDateShort(minDate)),
      invalid: false,
    };
  }
  return {
    text: t('date.allowed_until').replace('{max}', formatDateShort(maxDate!)),
    invalid: false,
  };
}

export function getDisabledDayTitle(
  d: Date,
  minDate: Date | undefined,
  maxDate: Date | undefined,
  t: (key: string) => string,
): string | undefined {
  if (isInvalidDateRange(minDate, maxDate)) return t('date.no_available_dates');
  const dayTs = startOfDay(d);
  if (minDate && dayTs < startOfDay(minDate)) {
    return t('date.disabled_before').replace('{min}', formatDateShort(minDate));
  }
  if (maxDate && dayTs > startOfDay(maxDate)) {
    return t('date.disabled_after').replace('{max}', formatDateShort(maxDate));
  }
  return undefined;
}

export function getDisabledMonthTitle(
  year: number,
  monthIdx: number,
  minDate: Date | undefined,
  maxDate: Date | undefined,
  t: (key: string) => string,
): string | undefined {
  if (isInvalidDateRange(minDate, maxDate)) return t('date.no_available_dates');
  const firstTs = new Date(year, monthIdx, 1).getTime();
  const lastTs = new Date(year, monthIdx + 1, 0).getTime();
  if (minDate && lastTs < startOfDay(minDate)) {
    return t('date.disabled_before').replace('{min}', formatDateShort(minDate));
  }
  if (maxDate && firstTs > startOfDay(maxDate)) {
    return t('date.disabled_after').replace('{max}', formatDateShort(maxDate));
  }
  return undefined;
}

export function getDisabledYearTitle(
  year: number,
  minDate: Date | undefined,
  maxDate: Date | undefined,
  t: (key: string) => string,
): string | undefined {
  if (isInvalidDateRange(minDate, maxDate)) return t('date.no_available_dates');
  const firstTs = new Date(year, 0, 1).getTime();
  const lastTs = new Date(year, 11, 31).getTime();
  if (minDate && lastTs < startOfDay(minDate)) {
    return t('date.disabled_before').replace('{min}', formatDateShort(minDate));
  }
  if (maxDate && firstTs > startOfDay(maxDate)) {
    return t('date.disabled_after').replace('{max}', formatDateShort(maxDate));
  }
  return undefined;
}
