import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { Clock } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';

export interface TimePickerFieldProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  disabled?: boolean;
  compact?: boolean;
  minuteStep?: number;
  className?: string;
}

function clampAndPad(raw: string | number, max: number): string {
  const num = Number.parseInt(String(raw), 10);
  if (Number.isNaN(num)) return '00';
  return String(Math.min(max, Math.max(0, num))).padStart(2, '0');
}

function parseTimeValue(value: string): [string, string] {
  const [h = '00', m = '00'] = value.split(':');
  return [clampAndPad(h, 23), clampAndPad(m, 59)];
}

export function TimePickerField({
  value,
  onChange,
  label,
  disabled = false,
  compact = false,
  minuteStep = 1,
  className = '',
}: TimePickerFieldProps) {
  const { t } = useI18n();
  const triggerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const hourInputRef = useRef<HTMLInputElement>(null);
  const minuteInputRef = useRef<HTMLInputElement>(null);
  const hourListRef = useRef<HTMLDivElement>(null);
  const minuteListRef = useRef<HTMLDivElement>(null);

  const [hour, minute] = useMemo(() => parseTimeValue(value), [value]);
  const [hourDraft, setHourDraft] = useState(hour);
  const [minuteDraft, setMinuteDraft] = useState(minute);
  const [open, setOpen] = useState(false);
  const [panelStyle, setPanelStyle] = useState<CSSProperties>({
    position: 'fixed',
    zIndex: 85,
    top: -9999,
    left: -9999,
  });
  const [openUp, setOpenUp] = useState(false);

  useEffect(() => {
    setHourDraft(hour);
  }, [hour]);

  useEffect(() => {
    setMinuteDraft(minute);
  }, [minute]);

  const hours = useMemo(
    () => Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0')),
    [],
  );

  const minutes = useMemo(() => {
    const step = Math.max(1, Math.min(30, Math.floor(minuteStep)));
    const list: string[] = [];
    for (let m = 0; m < 60; m += step) {
      list.push(String(m).padStart(2, '0'));
    }
    return list;
  }, [minuteStep]);

  const updatePosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const panelWidth = 180;
    const panelHeight = 236;
    const gap = 6;

    const spaceBelow = window.innerHeight - rect.bottom - gap - 12;
    const spaceAbove = rect.top - gap - 12;
    const shouldOpenUp = spaceBelow < panelHeight && spaceAbove > spaceBelow;
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - panelWidth - 12));
    setOpenUp(shouldOpenUp);

    setPanelStyle({
      position: 'fixed',
      zIndex: 85,
      width: panelWidth,
      maxHeight: Math.max(180, shouldOpenUp ? spaceAbove : spaceBelow),
      overflowY: 'auto',
      left,
      ...(shouldOpenUp
        ? { bottom: window.innerHeight - rect.top + gap }
        : { top: rect.bottom + gap }),
    });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    hourListRef.current
      ?.querySelector(`[data-value="${hour}"]`)
      ?.scrollIntoView({ block: 'center' });
    minuteListRef.current
      ?.querySelector(`[data-value="${minute}"]`)
      ?.scrollIntoView({ block: 'center' });
  }, [open, hour, minute]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: MouseEvent) {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setOpen(false);
    }
    function onKeyDown(e: globalThis.KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
      }
    }
    function onScroll(e: Event) {
      if (e.target instanceof Node && panelRef.current?.contains(e.target)) return;
      updatePosition();
    }
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [open, updatePosition]);

  function commitHour(raw: string) {
    const next = clampAndPad(raw, 23);
    setHourDraft(next);
    onChange(`${next}:${minute}`);
  }

  function commitMinute(raw: string) {
    const next = clampAndPad(raw, 59);
    setMinuteDraft(next);
    onChange(`${hour}:${next}`);
  }

  function handleHourKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const delta = e.key === 'ArrowUp' ? 1 : -1;
      const next = (Number.parseInt(hour, 10) + delta + 24) % 24;
      commitHour(String(next));
    } else if (e.key === 'ArrowRight' || e.key === ':') {
      e.preventDefault();
      minuteInputRef.current?.focus();
      minuteInputRef.current?.select();
    }
  }

  function handleMinuteKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const delta = e.key === 'ArrowUp' ? 1 : -1;
      const next = (Number.parseInt(minute, 10) + delta + 60) % 60;
      commitMinute(String(next));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      hourInputRef.current?.focus();
      hourInputRef.current?.select();
    }
  }

  return (
    <div className={`form-field ${className}`.trim()}>
      {label && <span className="form-label">{label}</span>}

      <div
        ref={triggerRef}
        className={`inline-flex w-fit items-center gap-1 rounded-xl border border-slate-200/60 bg-slate-100 transition-[background-color,box-shadow] duration-150 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 dark:border-slate-800/60 dark:bg-slate-950/40 ${
          compact ? 'h-9 px-2.5' : 'h-10 px-3'
        } ${disabled ? 'pointer-events-none opacity-55' : ''}`}
      >
        <input
          ref={hourInputRef}
          type="text"
          inputMode="numeric"
          maxLength={2}
          autoComplete="off"
          disabled={disabled}
          aria-label={t('date.hours_label')}
          value={hourDraft}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, '').slice(0, 2);
            setHourDraft(digits);
            if (digits.length === 2) {
              commitHour(digits);
              minuteInputRef.current?.focus();
              minuteInputRef.current?.select();
            }
          }}
          onBlur={() => commitHour(hourDraft)}
          onKeyDown={handleHourKeyDown}
          className="w-7 bg-transparent text-center font-mono text-sm font-extrabold text-slate-900 outline-none dark:text-white"
        />

        <span className="font-mono text-sm font-extrabold text-slate-400 select-none">:</span>

        <input
          ref={minuteInputRef}
          type="text"
          inputMode="numeric"
          maxLength={2}
          autoComplete="off"
          disabled={disabled}
          aria-label={t('date.minutes_label')}
          value={minuteDraft}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, '').slice(0, 2);
            setMinuteDraft(digits);
            if (digits.length === 2) {
              commitMinute(digits);
            }
          }}
          onBlur={() => commitMinute(minuteDraft)}
          onKeyDown={handleMinuteKeyDown}
          className="w-7 bg-transparent text-center font-mono text-sm font-extrabold text-slate-900 outline-none dark:text-white"
        />

        <button
          type="button"
          disabled={disabled}
          aria-label={t('date.hour')}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition-[background-color,opacity] duration-150 hover:bg-slate-200/80 hover:text-primary dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <Clock className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>

      {open &&
        createPortal(
          <div
            ref={panelRef}
            style={panelStyle}
            className={`glass-popover custom-scrollbar grid grid-cols-2 gap-1.5 overscroll-contain rounded-xl p-2 ${
              openUp ? 'animate-popover-in-top' : 'animate-popover-in'
            }`}
          >
            <div className="space-y-1">
              <div className="px-2 py-0.5 text-center text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                {t('date.hours_label')}
              </div>
              <div
                ref={hourListRef}
                className="custom-scrollbar max-h-48 space-y-0.5 overflow-y-auto pr-0.5"
              >
                {hours.map((h) => {
                  const active = h === hour;
                  return (
                    <button
                      key={h}
                      type="button"
                      data-value={h}
                      onClick={() => onChange(`${h}:${minute}`)}
                      className={`w-full rounded-lg py-1.5 text-center font-mono text-xs font-bold select-none transition-[background-color,opacity] duration-100 ${
                        active
                          ? 'bg-primary text-white'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {h}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1">
              <div className="px-2 py-0.5 text-center text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                {t('date.minutes_label')}
              </div>
              <div
                ref={minuteListRef}
                className="custom-scrollbar max-h-48 space-y-0.5 overflow-y-auto pr-0.5"
              >
                {minutes.map((m) => {
                  const active = m === minute;
                  return (
                    <button
                      key={m}
                      type="button"
                      data-value={m}
                      onClick={() => {
                        onChange(`${hour}:${m}`);
                        setOpen(false);
                      }}
                      className={`w-full rounded-lg py-1.5 text-center font-mono text-xs font-bold select-none transition-[background-color,opacity] duration-100 ${
                        active
                          ? 'bg-primary text-white'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
