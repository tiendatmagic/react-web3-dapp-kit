import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import {
  POPOVER_EXIT_MS,
  getPopoverMotionClass,
  useAnimatedPresence,
} from '@/core/hooks/useAnimatedPresence';

export interface SelectOption<T extends string | number = string> {
  label: string;
  value: T;
  disabled?: boolean;
}

interface BaseSelectProps<T extends string | number = string> {
  options: SelectOption<T>[];
  placeholder?: string;
  label?: string;
  showSearch?: boolean;
  disabled?: boolean;
  placement?: 'auto' | 'bottom' | 'top';
  menuMinWidth?: number;
  containerClassName?: string;
  triggerClassName?: string;
}

export type SelectProps<T extends string | number = string> = BaseSelectProps<T> &
  (
    | {
        multiple?: false;
        value: T | null | undefined;
        onChange: (value: T) => void;
      }
    | {
        multiple: true;
        value: T[];
        onChange: (value: T[]) => void;
      }
  );

export function Select<T extends string | number = string>(props: SelectProps<T>) {
  const {
    options,
    placeholder,
    label,
    showSearch = false,
    disabled = false,
    placement = 'auto',
    menuMinWidth,
    containerClassName = 'w-full',
    triggerClassName = 'form-input',
  } = props;

  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [openTop, setOpenTop] = useState(false);
  const [search, setSearch] = useState('');
  const [menuStyle, setMenuStyle] = useState<CSSProperties>({});
  const { rendered, closing } = useAnimatedPresence(open, POPOVER_EXIT_MS);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const selectedLabel = useMemo(() => {
    if (props.multiple) {
      if (!props.value.length) return '';
      const labels = props.value
        .map((v) => options.find((o) => o.value === v)?.label)
        .filter(Boolean);
      return labels.join(', ');
    }
    return options.find((o) => o.value === props.value)?.label ?? '';
  }, [options, props.multiple, props.value]);

  const filteredOptions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, search]);

  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const vh = window.innerHeight;
    const spaceBelow = vh - rect.bottom - 8;
    const spaceAbove = rect.top - 8;
    const estimatedHeight = Math.min(280, filteredOptions.length * 42 + (showSearch ? 56 : 16));

    const shouldOpenTop =
      placement === 'top' ||
      (placement === 'auto' && spaceBelow < Math.min(estimatedHeight, 220) && spaceAbove > spaceBelow);

    const rawWidth = Math.max(rect.width, menuMinWidth ?? 0);
    const width = Math.min(rawWidth, window.innerWidth - 16);
    const maxLeft = Math.max(8, window.innerWidth - width - 8);
    setOpenTop(shouldOpenTop);

    setMenuStyle({
      position: 'fixed',
      zIndex: 85,
      width: `${width}px`,
      left: `${Math.max(8, Math.min(rect.left, maxLeft))}px`,
      maxHeight: `${Math.max(140, Math.min(280, shouldOpenTop ? spaceAbove : spaceBelow))}px`,
      ...(shouldOpenTop
        ? { bottom: `${vh - rect.top + 6}px` }
        : { top: `${rect.bottom + 6}px` }),
    });
  }, [filteredOptions.length, menuMinWidth, placement, showSearch]);

  useLayoutEffect(() => {
    if (open) {
      updatePosition();
    }
  }, [open, updatePosition]);

  useEffect(() => {
    if (open || !rendered) {
      setSearch('');
    }
  }, [open, rendered]);

  useEffect(() => {
    if (!open) return;
    let focusTimer: number | null = null;
    if (showSearch) {
      focusTimer = window.setTimeout(() => searchRef.current?.focus(), 0);
    }

    function handleOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (
        !triggerRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    function handleReposition() {
      updatePosition();
    }

    function handleScroll(e: Event) {
      if (e.target instanceof Node && menuRef.current?.contains(e.target)) return;
      updatePosition();
    }

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey, true);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleScroll, true);
    return () => {
      if (focusTimer !== null) window.clearTimeout(focusTimer);
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey, true);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [open, showSearch, updatePosition]);

  function isSelected(opt: SelectOption<T>): boolean {
    if (props.multiple) return props.value.includes(opt.value);
    return props.value === opt.value;
  }

  function handleSelect(opt: SelectOption<T>) {
    if (opt.disabled) return;
    if (props.multiple) {
      const next = props.value.includes(opt.value)
        ? props.value.filter((v) => v !== opt.value)
        : [...props.value, opt.value];
      props.onChange(next);
      return;
    }
    props.onChange(opt.value);
    setOpen(false);
  }

  return (
    <div className={`${label ? 'form-field' : ''} ${containerClassName} select-none ${disabled ? 'opacity-60' : ''}`.trim()}>
      {label && <span className="form-label">{label}</span>}

      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className={`${triggerClassName} flex cursor-pointer items-center justify-between text-left select-none transition-[transform,scale,background-color,box-shadow] duration-200 focus:outline-none focus:!border-primary focus:ring-1 focus:ring-primary/20 disabled:cursor-not-allowed ${
          open ? '!border-primary ring-1 ring-primary/20' : ''
        }`}
      >
        <span
          className={`truncate font-semibold select-none ${
            !selectedLabel ? 'text-slate-400 font-normal dark:text-slate-500' : ''
          }`}
        >
          {selectedLabel || placeholder || t('common.select')}
        </span>
        <ChevronDown
          strokeWidth={2}
          className={`ml-2 h-4 w-4 shrink-0 origin-center transition-transform duration-200 ${
            open ? 'rotate-180 text-primary' : 'text-slate-400'
          }`}
        />
      </button>

      {rendered &&
        createPortal(
          <div
            ref={menuRef}
            role="listbox"
            aria-hidden={closing || undefined}
            data-state={closing ? 'closing' : 'open'}
            style={menuStyle}
            className={`glass-popover flex flex-col overflow-hidden rounded-xl p-2 text-slate-800 select-none dark:text-slate-100 ${getPopoverMotionClass(
              openTop ? 'top' : 'bottom',
              closing,
            )}`}
          >
            {showSearch && (
              <div className="mb-1.5 flex h-9 shrink-0 items-center gap-2 rounded-[11px] border border-slate-200/50 bg-slate-100 px-3 transition-[box-shadow] duration-150 focus-within:!border-primary focus-within:ring-1 focus-within:ring-primary/20 dark:border-slate-800/60 dark:bg-slate-950/40">
                <Search className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" strokeWidth={2} />
                <input
                  ref={searchRef}
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t('common.search')}
                  className="w-full border-0 bg-transparent p-0 text-sm font-semibold text-slate-800 outline-none dark:text-slate-100"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    aria-label={t('common.clear')}
                    className="shrink-0 cursor-pointer p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={2} />
                  </button>
                )}
              </div>
            )}

            <div className="custom-scrollbar flex-1 space-y-0.5 overscroll-contain overflow-y-auto select-none">
              {filteredOptions.length === 0 ? (
                <div className="px-3 py-3 text-center text-xs font-semibold text-slate-400 select-none">
                  {t('common.no_results')}
                </div>
              ) : (
                filteredOptions.map((opt) => {
                  const active = isSelected(opt);
                  return (
                    <button
                      key={String(opt.value)}
                      type="button"
                      role="option"
                      disabled={opt.disabled}
                      aria-selected={active}
                      onClick={() => handleSelect(opt)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-[11px] px-3 py-2 text-left text-sm font-semibold select-none transition-[background-color] duration-150 disabled:cursor-not-allowed disabled:opacity-40 ${
                        !props.multiple && active
                          ? 'bg-primary/10 font-bold text-primary hover:bg-primary/15 dark:bg-primary/20 dark:hover:bg-primary/25'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800/80 dark:hover:text-white'
                      }`}
                    >
                      <span className="flex min-w-0 flex-1 items-center gap-2.5 truncate">
                        {props.multiple && (
                          <span
                            className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[5px] border transition-[background-color] duration-150 ${
                              active
                                ? 'border-primary bg-primary text-white'
                                : 'border-slate-300 bg-transparent dark:border-slate-700'
                            }`}
                          >
                            {active && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                          </span>
                        )}
                        <span className="flex-1 truncate select-none">{opt.label}</span>
                      </span>
                      {!props.multiple && active && (
                        <Check className="ml-2 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
