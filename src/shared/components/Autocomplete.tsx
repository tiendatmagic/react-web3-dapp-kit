import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { Loader2, Search, X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import {
  POPOVER_EXIT_MS,
  getPopoverMotionClass,
  useAnimatedPresence,
} from '@/core/hooks/useAnimatedPresence';
import { Badge } from '@/shared/components/Badge';

export interface AutocompleteOption {
  value: string | number;
  label: string;
  subtitle?: string;
  meta?: string;
  icon?: ReactNode;
  badge?: string;
  disabled?: boolean;
}

export interface AutocompleteProps {
  options: readonly AutocompleteOption[];
  value: string;
  onChange: (value: string) => void;
  onSelect?: (option: AutocompleteOption) => void;
  filterLocally?: boolean;
  loading?: boolean;
  minChars?: number;
  clearable?: boolean;
  label?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export function Autocomplete({
  options,
  value,
  onChange,
  onSelect,
  filterLocally = true,
  loading = false,
  minChars = 0,
  clearable = true,
  label,
  placeholder,
  error,
  disabled = false,
  className = '',
}: AutocompleteProps) {
  const { t } = useI18n();
  const id = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [panelStyle, setPanelStyle] = useState<CSSProperties>({
    position: 'fixed',
    zIndex: 85,
    top: -9999,
    left: -9999,
    width: 240,
  });

  const filtered = useMemo(() => {
    if (!filterLocally) return options;
    const q = value.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        (opt.subtitle && opt.subtitle.toLowerCase().includes(q)) ||
        String(opt.value).toLowerCase().includes(q),
    );
  }, [filterLocally, options, value]);

  const shouldShow = open && value.trim().length >= minChars && !disabled;
  const { rendered, closing } = useAnimatedPresence(shouldShow, POPOVER_EXIT_MS);
  const lastFilteredRef = useRef(filtered);
  const lastLoadingRef = useRef(loading);
  if (shouldShow) {
    lastFilteredRef.current = filtered;
    lastLoadingRef.current = loading;
  }
  const displayFiltered = closing ? lastFilteredRef.current : filtered;
  const displayLoading = closing ? lastLoadingRef.current : loading;

  useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  useEffect(() => {
    setActiveIndex(-1);
  }, [options]);

  const updatePosition = useCallback(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const gap = 6;
    const spaceBelow = window.innerHeight - rect.bottom - gap - 12;
    const spaceAbove = rect.top - gap - 12;
    const shouldOpenUp = spaceBelow < 200 && spaceAbove > spaceBelow;
    const width = Math.min(rect.width, window.innerWidth - 16);
    setOpenUp(shouldOpenUp);

    setPanelStyle({
      position: 'fixed',
      zIndex: 85,
      left: Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)),
      width,
      maxHeight: Math.max(120, Math.min(260, shouldOpenUp ? spaceAbove : spaceBelow)),
      ...(shouldOpenUp
        ? { bottom: window.innerHeight - rect.top + gap }
        : { top: rect.bottom + gap }),
    });
  }, []);

  useLayoutEffect(() => {
    if (!shouldShow) return;
    updatePosition();
  }, [shouldShow, filtered.length, updatePosition]);

  useEffect(() => {
    if (!shouldShow) return;
    function onPointerDown(e: MouseEvent) {
      const target = e.target as Node;
      if (wrapperRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setOpen(false);
    }
    function onScroll(e: Event) {
      if (e.target instanceof Node && panelRef.current?.contains(e.target)) return;
      updatePosition();
    }
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [shouldShow, updatePosition]);

  function selectOption(opt: AutocompleteOption) {
    if (opt.disabled) return;
    onChange(opt.label);
    onSelect?.(opt);
    setOpen(false);
    setActiveIndex(-1);
  }

  useEffect(() => {
    if (!shouldShow || activeIndex < 0) return;
    panelRef.current
      ?.querySelector(`[data-option-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, shouldShow]);

  function findNextEnabledIndex(start: number, step: 1 | -1): number {
    if (filtered.length === 0) return -1;
    for (let i = 1; i <= filtered.length; i += 1) {
      const idx = (start + i * step + filtered.length) % filtered.length;
      if (!filtered[idx]?.disabled) return idx;
    }
    return -1;
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if (!shouldShow) {
      if (e.key === 'ArrowDown') setOpen(true);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => findNextEnabledIndex(prev, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => findNextEnabledIndex(prev < 0 ? 0 : prev, -1));
    } else if (e.key === 'Enter' && activeIndex >= 0 && filtered[activeIndex]) {
      e.preventDefault();
      selectOption(filtered[activeIndex]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
    }
  }

  return (
    <div className={`form-field ${className}`.trim()}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
        </label>
      )}

      <div ref={wrapperRef} className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400"
          strokeWidth={2}
        />
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={shouldShow}
          aria-autocomplete="list"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          value={value}
          disabled={disabled}
          placeholder={placeholder ?? t('common.search')}
          onFocus={() => setOpen(true)}
          onBlur={(e) => {
            const related = e.relatedTarget as Node | null;
            if (related && (panelRef.current?.contains(related) || wrapperRef.current?.contains(related))) {
              return;
            }
            setOpen(false);
          }}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          className={`h-10 w-full rounded-xl border bg-slate-100 pr-9 pl-10 text-sm font-semibold text-slate-800 outline-none transition-[background-color,box-shadow] duration-150 focus:ring-2 disabled:opacity-60 dark:bg-slate-950/40 dark:text-white ${
            error
              ? 'border-rose-500 focus:ring-rose-500/20'
              : 'border-slate-200/50 focus:border-primary focus:ring-primary/20 dark:border-slate-800/50'
          }`}
        />

        <div className="absolute right-2.5 flex items-center">
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin text-primary" strokeWidth={2} />
          ) : clearable && value && !disabled ? (
            <button
              type="button"
              onClick={() => {
                onChange('');
                setActiveIndex(-1);
              }}
              aria-label={t('common.clear')}
              className="btn-close-sm h-6 w-6"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2.2} />
            </button>
          ) : null}
        </div>
      </div>

      {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}

      {rendered &&
        createPortal(
          <div
            ref={panelRef}
            role="listbox"
            aria-hidden={closing || undefined}
            data-state={closing ? 'closing' : 'open'}
            style={panelStyle}
            className={`glass-popover custom-scrollbar overscroll-contain overflow-y-auto rounded-xl p-1.5 ${getPopoverMotionClass(
              openUp ? 'top' : 'bottom',
              closing,
            )}`}
          >
            {displayLoading ? (
              <div className="flex items-center justify-center gap-2 px-3 py-4 text-xs font-semibold text-slate-500">
                <Loader2 className="h-4 w-4 animate-spin text-primary" strokeWidth={2} />
                {t('wallet.loading')}
              </div>
            ) : displayFiltered.length === 0 ? (
              <div className="px-3 py-4 text-center text-xs font-semibold text-slate-500">
                {t('common.no_results')}
              </div>
            ) : (
              displayFiltered.map((opt, idx) => (
                <button
                  key={String(opt.value)}
                  type="button"
                  data-option-index={idx}
                  role="option"
                  aria-selected={idx === activeIndex}
                  disabled={opt.disabled}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                  }}
                  onClick={() => selectOption(opt)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-[background-color,opacity] duration-100 disabled:pointer-events-none disabled:opacity-45 ${
                    idx === activeIndex
                      ? 'bg-primary/[0.1] text-primary dark:bg-primary/[0.18]'
                      : 'text-slate-700 hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    {opt.icon && <span className="shrink-0">{opt.icon}</span>}
                    <span className="min-w-0">
                      <span className="block truncate font-bold">{opt.label}</span>
                      {opt.subtitle && (
                        <span className="block truncate text-[11px] font-medium opacity-70">
                          {opt.subtitle}
                        </span>
                      )}
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-1.5">
                    {opt.badge && (
                      <Badge variant="secondary" size="sm">
                        {opt.badge}
                      </Badge>
                    )}
                    {opt.meta && (
                      <span className="font-mono text-[11px] text-slate-400">
                        {opt.meta}
                      </span>
                    )}
                  </span>
                </button>
              ))
            )}
          </div>,
          document.body,
        )}
    </div>
  );
}
