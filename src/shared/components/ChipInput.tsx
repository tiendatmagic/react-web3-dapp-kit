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
import { X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { Badge } from '@/shared/components/Badge';

export interface ChipSuggestion {
  value: string;
  label?: string;
  subtitle?: string;
  icon?: ReactNode;
  badge?: string;
}

export type ChipSuggestionInput = string | ChipSuggestion;

export interface ChipInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  suggestions?: readonly ChipSuggestionInput[];
  maxTags?: number;
  allowDuplicates?: boolean;
  allowCustom?: boolean;
  validate?: (tag: string) => boolean;
  label?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

function normalizeSuggestions(list?: readonly ChipSuggestionInput[]): ChipSuggestion[] {
  if (!list) return [];
  return list.map((item) => (typeof item === 'string' ? { value: item, label: item } : item));
}

export function ChipInput({
  value,
  onChange,
  suggestions,
  maxTags,
  allowDuplicates = false,
  allowCustom = true,
  validate,
  label,
  placeholder,
  error,
  disabled = false,
  className = '',
}: ChipInputProps) {
  const { t } = useI18n();
  const id = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState('');
  const [focused, setFocused] = useState(false);
  const [panelStyle, setPanelStyle] = useState<CSSProperties>({
    position: 'fixed',
    zIndex: 85,
    top: -9999,
    left: -9999,
    width: 240,
  });
  const [openUp, setOpenUp] = useState(false);

  const normalized = useMemo(() => normalizeSuggestions(suggestions), [suggestions]);
  const filteredSuggestions = useMemo(() => {
    const q = draft.trim().toLowerCase();
    return normalized.filter((item) => {
      if (!allowDuplicates && value.includes(item.value)) return false;
      if (!q) return true;
      return (
        item.value.toLowerCase().includes(q) ||
        (item.label && item.label.toLowerCase().includes(q))
      );
    });
  }, [allowDuplicates, draft, normalized, value]);

  const showSuggestions = focused && !disabled && filteredSuggestions.length > 0;
  const reachedMax = maxTags !== undefined && value.length >= maxTags;

  const updatePosition = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const gap = 6;
    const spaceBelow = window.innerHeight - rect.bottom - gap - 12;
    const spaceAbove = rect.top - gap - 12;
    const shouldOpenUp = spaceBelow < 220 && spaceAbove > spaceBelow;
    setOpenUp(shouldOpenUp);
    setPanelStyle({
      position: 'fixed',
      zIndex: 85,
      left: Math.max(8, Math.min(rect.left, window.innerWidth - rect.width - 8)),
      width: Math.min(rect.width, window.innerWidth - 16),
      maxHeight: Math.max(120, Math.min(220, shouldOpenUp ? spaceAbove : spaceBelow)),
      ...(shouldOpenUp
        ? { bottom: window.innerHeight - rect.top + gap }
        : { top: rect.bottom + gap }),
    });
  }, []);

  useLayoutEffect(() => {
    if (!showSuggestions) return;
    updatePosition();
  }, [showSuggestions, filteredSuggestions.length, value.length, updatePosition]);

  useEffect(() => {
    if (!showSuggestions) return;
    function onPointerDown(e: MouseEvent) {
      const target = e.target as Node;
      if (containerRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setFocused(false);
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
  }, [showSuggestions, updatePosition]);

  function addTag(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed || disabled || reachedMax) return;
    if (!allowDuplicates && value.includes(trimmed)) return;
    if (validate && !validate(trimmed)) return;
    onChange([...value, trimmed]);
    setDraft('');
  }

  function removeTag(index: number) {
    if (disabled) return;
    onChange(value.filter((_, i) => i !== index));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      if (allowCustom) {
        addTag(draft);
      } else if (filteredSuggestions[0]) {
        addTag(filteredSuggestions[0].value);
      }
    } else if (e.key === 'Backspace' && !draft && value.length > 0) {
      removeTag(value.length - 1);
    } else if (e.key === 'Escape') {
      setFocused(false);
    }
  }

  return (
    <div className={`form-field ${className}`.trim()}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
        </label>
      )}

      <div
        ref={containerRef}
        onClick={() => !disabled && inputRef.current?.focus()}
        className={`flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-xl border bg-slate-100 px-2.5 py-1.5 transition-[background-color,box-shadow] duration-150 dark:bg-slate-950/40 ${
          error
            ? 'border-rose-500'
            : focused
              ? 'border-primary ring-2 ring-primary/20'
              : 'border-slate-200/50 dark:border-slate-800/50'
        } ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-text'}`}
      >
        {value.map((tag, idx) => (
          <Badge key={`${tag}-${idx}`} variant="primary" size="md" className="gap-1 pr-1">
            <span>{tag}</span>
            {!disabled && (
              <button
                type="button"
                aria-label={`${t('common.remove')} ${tag}`}
                onClick={(e) => {
                  e.stopPropagation();
                  removeTag(idx);
                }}
                className="inline-flex h-4 w-4 items-center justify-center rounded-full hover:bg-primary/20"
              >
                <X className="h-3 w-3" strokeWidth={2.5} />
              </button>
            )}
          </Badge>
        ))}

        {!reachedMax && (
          <input
            ref={inputRef}
            id={id}
            type="text"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            value={draft}
            disabled={disabled}
            placeholder={value.length === 0 ? (placeholder ?? t('chips.placeholder')) : ''}
            onFocus={() => setFocused(true)}
            onBlur={() => window.setTimeout(() => setFocused(false), 120)}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            className="min-w-28 flex-1 bg-transparent py-0.5 text-sm font-semibold text-slate-800 outline-none dark:text-white"
          />
        )}
      </div>

      {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}

      {showSuggestions &&
        createPortal(
          <div
            ref={panelRef}
            role="listbox"
            style={panelStyle}
            className={`glass-popover custom-scrollbar overscroll-contain overflow-y-auto rounded-xl p-1.5 ${
              openUp ? 'animate-popover-in-top' : 'animate-popover-in'
            }`}
          >
            {filteredSuggestions.map((item) => (
              <button
                key={item.value}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  addTag(item.value);
                }}
                className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-semibold text-slate-700 transition-[background-color] duration-100 hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-slate-800/70"
              >
                <span className="flex min-w-0 items-center gap-2">
                  {item.icon && <span className="shrink-0">{item.icon}</span>}
                  <span className="min-w-0">
                    <span className="block truncate">{item.label ?? item.value}</span>
                    {item.subtitle && (
                      <span className="block truncate text-[11px] font-medium opacity-70">
                        {item.subtitle}
                      </span>
                    )}
                  </span>
                </span>
                {item.badge && (
                  <Badge variant="secondary" size="sm">
                    {item.badge}
                  </Badge>
                )}
              </button>
            ))}
          </div>,
          document.body,
        )}
    </div>
  );
}
