import { useEffect, useId, useRef, type KeyboardEvent } from 'react';
import { Loader2, Search, X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';

export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSearch?: (value: string) => void;
  debounceMs?: number;
  clearable?: boolean;
  loading?: boolean;
  placeholder?: string;
  label?: string;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'h-9 text-xs pl-9 pr-8',
  md: 'h-10 text-sm pl-10 pr-9',
  lg: 'h-11 text-sm pl-11 pr-10',
} as const;

export function SearchInput({
  value,
  onChange,
  onSearch,
  debounceMs = 0,
  clearable = true,
  loading = false,
  placeholder,
  label,
  disabled = false,
  size = 'md',
  className = '',
}: SearchInputProps) {
  const { t } = useI18n();
  const id = useId();
  const timerRef = useRef<number | null>(null);
  const onSearchRef = useRef(onSearch);
  const didMountRef = useRef(false);
  onSearchRef.current = onSearch;

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    if (!onSearchRef.current) return;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (debounceMs <= 0) {
      onSearchRef.current(value);
      return;
    }
    timerRef.current = window.setTimeout(() => {
      onSearchRef.current?.(value);
      timerRef.current = null;
    }, debounceMs);
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [debounceMs, value]);

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Escape' && value && clearable && !disabled) {
      e.preventDefault();
      e.stopPropagation();
      onChange('');
    } else if (e.key === 'Enter' && onSearchRef.current && !disabled) {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      onSearchRef.current(value);
    }
  }

  return (
    <div className={`form-field ${className}`.trim()}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400 dark:text-slate-500"
          strokeWidth={2}
        />
        <input
          id={id}
          type="search"
          autoComplete="off"
          spellCheck={false}
          value={value}
          disabled={disabled}
          placeholder={placeholder ?? t('common.search')}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          className={`w-full rounded-xl border border-slate-200/50 bg-slate-100 font-semibold text-slate-800 outline-none transition-[background-color,box-shadow] duration-150 focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60 dark:border-slate-800/50 dark:bg-slate-950/40 dark:text-white ${SIZE_CLASSES[size]}`}
        />

        <div className="absolute right-2.5 flex items-center">
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin text-primary" strokeWidth={2} />
          ) : clearable && value && !disabled ? (
            <button
              type="button"
              onClick={() => onChange('')}
              aria-label={t('common.clear')}
              className="btn-close-sm h-6 w-6"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2.2} />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
