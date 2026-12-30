import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ClipboardEvent,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import {
  POPOVER_EXIT_MS,
  getPopoverMotionClass,
  useAnimatedPresence,
} from '@/core/hooks/useAnimatedPresence';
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
  addOnBlur?: boolean;
  separators?: string[];
  validate?: (tag: string) => boolean;
  onTagAdd?: (tag: string) => void;
  onTagRemove?: (tag: string, index: number) => void;
  onTagRejected?: (tag: string, reason: 'duplicate' | 'max' | 'invalid' | 'custom_disabled') => void;
  label?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

const DEFAULT_SEPARATORS = [',', ';', '\n'];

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
  addOnBlur = false,
  separators = DEFAULT_SEPARATORS,
  validate,
  onTagAdd,
  onTagRemove,
  onTagRejected,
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
  const blurTimerRef = useRef<number | null>(null);
  const [draft, setDraft] = useState('');
  const [focused, setFocused] = useState(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
  const [panelStyle, setPanelStyle] = useState<CSSProperties>({
    position: 'fixed',
    zIndex: 85,
    top: -9999,
    left: -9999,
    width: 240,
  });
  const [openUp, setOpenUp] = useState(false);

  const normalized = useMemo(() => normalizeSuggestions(suggestions), [suggestions]);
  const hasTag = useCallback(
    (list: string[], candidate: string) => {
      const lower = candidate.toLowerCase();
      return list.some((item) => item.toLowerCase() === lower);
    },
    [],
  );

  const filteredSuggestions = useMemo(() => {
    const q = draft.trim().toLowerCase();
    return normalized.filter((item) => {
      if (!allowDuplicates && hasTag(value, item.value)) return false;
      if (!q) return true;
      return (
        item.value.toLowerCase().includes(q) ||
        Boolean(item.label && item.label.toLowerCase().includes(q)) ||
        Boolean(item.subtitle && item.subtitle.toLowerCase().includes(q))
      );
    });
  }, [allowDuplicates, draft, hasTag, normalized, value]);

  const reachedMax = maxTags !== undefined && value.length >= maxTags;
  const showSuggestions = focused && !disabled && !reachedMax && filteredSuggestions.length > 0;
  const { rendered, closing } = useAnimatedPresence(showSuggestions, POPOVER_EXIT_MS);
  const lastSuggestionsRef = useRef(filteredSuggestions);
  if (showSuggestions) {
    lastSuggestionsRef.current = filteredSuggestions;
  }
  const displaySuggestions = closing ? lastSuggestionsRef.current : filteredSuggestions;

  useEffect(() => {
    if (disabled) setFocused(false);
  }, [disabled]);

  useEffect(() => {
    setActiveSuggestionIndex((prev) =>
      filteredSuggestions.length === 0 ? -1 : Math.min(prev, filteredSuggestions.length - 1),
    );
  }, [filteredSuggestions.length]);

  useEffect(() => {
    if (!showSuggestions || activeSuggestionIndex < 0) return;
    panelRef.current
      ?.querySelector(`[data-suggestion-index="${activeSuggestionIndex}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [activeSuggestionIndex, showSuggestions]);

  useEffect(() => {
    return () => {
      if (blurTimerRef.current !== null) {
        window.clearTimeout(blurTimerRef.current);
      }
    };
  }, []);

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

  function addTags(rawItems: string[], fromSuggestion = false) {
    if (disabled) return;
    const next = [...value];
    let addedAny = false;
    for (const raw of rawItems) {
      const trimmed = raw.trim();
      if (!trimmed) continue;
      if (maxTags !== undefined && next.length >= maxTags) {
        onTagRejected?.(trimmed, 'max');
        break;
      }
      if (!allowCustom && !fromSuggestion && !normalized.some((s) => s.value.toLowerCase() === trimmed.toLowerCase())) {
        onTagRejected?.(trimmed, 'custom_disabled');
        continue;
      }
      if (!allowDuplicates && hasTag(next, trimmed)) {
        onTagRejected?.(trimmed, 'duplicate');
        continue;
      }
      if (validate && !validate(trimmed)) {
        onTagRejected?.(trimmed, 'invalid');
        continue;
      }
      next.push(trimmed);
      onTagAdd?.(trimmed);
      addedAny = true;
    }
    if (addedAny) {
      onChange(next);
      setDraft('');
      setActiveSuggestionIndex(-1);
    }
  }

  function addTag(raw: string, fromSuggestion = false) {
    addTags([raw], fromSuggestion);
  }

  function removeTag(index: number) {
    if (disabled) return;
    const removed = value[index];
    onChange(value.filter((_, i) => i !== index));
    if (removed !== undefined) onTagRemove?.(removed, index);
  }

  function splitBySeparators(text: string): string[] {
    if (separators.length === 0) return [text];
    const escaped = separators.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    return text.split(new RegExp(escaped, 'g'));
  }

  function handleDraftChange(nextRaw: string) {
    if (disabled || reachedMax) return;
    const hasSep = separators.some((sep) => nextRaw.includes(sep));
    if (hasSep) {
      const parts = splitBySeparators(nextRaw);
      const tail = parts.pop() ?? '';
      addTags(parts);
      setDraft(tail);
      return;
    }
    setDraft(nextRaw);
    setActiveSuggestionIndex(-1);
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    if (disabled || reachedMax) return;
    const pasted = e.clipboardData.getData('text');
    if (!pasted) return;
    const hasSep = separators.some((sep) => pasted.includes(sep)) || pasted.includes('\n');
    if (!hasSep) return;
    e.preventDefault();
    addTags(splitBySeparators(pasted.replace(/\r?\n/g, separators[0] ?? ',')));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'ArrowDown' && showSuggestions) {
      e.preventDefault();
      setActiveSuggestionIndex((prev) =>
        prev + 1 < filteredSuggestions.length ? prev + 1 : 0,
      );
      return;
    }
    if (e.key === 'ArrowUp' && showSuggestions) {
      e.preventDefault();
      setActiveSuggestionIndex((prev) =>
        prev - 1 >= 0 ? prev - 1 : filteredSuggestions.length - 1,
      );
      return;
    }
    if (e.key === 'Enter' || separators.includes(e.key)) {
      if (e.key === 'Enter' && showSuggestions && activeSuggestionIndex >= 0 && filteredSuggestions[activeSuggestionIndex]) {
        e.preventDefault();
        addTag(filteredSuggestions[activeSuggestionIndex].value, true);
        return;
      }
      e.preventDefault();
      if (reachedMax) return;
      if (allowCustom) {
        addTag(draft);
      } else if (filteredSuggestions[0]) {
        addTag(filteredSuggestions[0].value, true);
      } else if (draft.trim()) {
        onTagRejected?.(draft.trim(), 'custom_disabled');
      }
    } else if (e.key === 'Backspace' && !draft && value.length > 0) {
      removeTag(value.length - 1);
    } else if (e.key === 'Escape' && showSuggestions) {
      e.preventDefault();
      e.stopPropagation();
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
          readOnly={reachedMax}
          placeholder={value.length === 0 ? (placeholder ?? t('chips.placeholder')) : ''}
          onFocus={() => {
            if (blurTimerRef.current !== null) {
              window.clearTimeout(blurTimerRef.current);
              blurTimerRef.current = null;
            }
            setFocused(true);
          }}
          onBlur={(e) => {
            const related = e.relatedTarget as Node | null;
            if (related && (panelRef.current?.contains(related) || containerRef.current?.contains(related))) {
              return;
            }
            if (blurTimerRef.current !== null) {
              window.clearTimeout(blurTimerRef.current);
            }
            blurTimerRef.current = window.setTimeout(() => {
              if (addOnBlur && draft.trim() && allowCustom && !reachedMax) {
                addTag(draft);
              }
              setFocused(false);
              blurTimerRef.current = null;
            }, 120);
          }}
          onChange={(e) => handleDraftChange(e.target.value)}
          onPaste={handlePaste}
          onKeyDown={handleKeyDown}
          className="min-w-20 flex-1 bg-transparent py-0.5 text-sm font-semibold text-slate-800 outline-none dark:text-white"
        />
      </div>

      {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}

      {rendered &&
        displaySuggestions.length > 0 &&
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
            {displaySuggestions.map((item, idx) => {
              const active = idx === activeSuggestionIndex;
              return (
                <button
                  key={item.value}
                  type="button"
                  data-suggestion-index={idx}
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setActiveSuggestionIndex(idx)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                  }}
                  onClick={() => addTag(item.value, true)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-semibold transition-[background-color] duration-100 ${
                    active
                      ? 'bg-primary/[0.1] text-primary dark:bg-primary/[0.18]'
                      : 'text-slate-700 hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-slate-800/70'
                  }`}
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
              );
            })}
          </div>,
          document.body,
        )}
    </div>
  );
}
