import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { useCommandPalette } from '@/core/contexts/command-palette.context';
import { useI18n } from '@/core/contexts/i18n.context';
import { lockBodyScroll } from '@/core/utils/scroll-lock.utils';
import { EmptyState } from './EmptyState';
import { Kbd } from './Kbd';

export interface CommandItem {
  readonly id: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly group: string;
  readonly icon?: ReactNode;
  readonly shortcut?: readonly string[];
  readonly keywords?: readonly string[];
  readonly badge?: string;
  readonly disabled?: boolean;
  readonly action: () => void;
}

export interface CommandPaletteProps {
  items: readonly CommandItem[];
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSelect?: (item: CommandItem) => void;
  placeholder?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  enableGlobalShortcut?: boolean;
  useGlobalService?: boolean;
}

interface CommandGroup {
  readonly name: string;
  readonly items: readonly { item: CommandItem; flatIndex: number }[];
}

const PALETTE_EXIT_DURATION_MS = 150;
const paletteStack: symbol[] = [];

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

export function CommandPalette({
  items,
  isOpen: controlledOpen = false,
  onOpenChange,
  onSelect,
  placeholder,
  emptyTitle,
  emptyDescription,
  enableGlobalShortcut = true,
  useGlobalService = false,
}: CommandPaletteProps) {
  const { t } = useI18n();
  const globalPalette = useCommandPalette();

  const openState = useGlobalService ? globalPalette.isOpen : controlledOpen;

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastOpenRef = useRef(false);
  const instanceIdRef = useRef<symbol>(Symbol('command-palette'));
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const skipRestoreFocusRef = useRef(false);
  const baseId = useId();
  const listboxId = `${baseId}-listbox`;
  const optionId = (index: number) => `${baseId}-option-${index}`;

  const isTopMost = useCallback(
    () => paletteStack[paletteStack.length - 1] === instanceIdRef.current,
    [],
  );

  const setOpen = useCallback(
    (next: boolean) => {
      if (useGlobalService) {
        if (next) {
          globalPalette.open();
        } else {
          globalPalette.close();
        }
      } else {
        onOpenChange?.(next);
      }
    },
    [globalPalette, onOpenChange, useGlobalService],
  );

  const filteredItems = useMemo<readonly CommandItem[]>(() => {
    const q = normalizeText(query.trim());
    if (!q) return items;

    return items.filter((item) => {
      if (normalizeText(item.title).includes(q)) return true;
      if (item.subtitle && normalizeText(item.subtitle).includes(q)) return true;
      if (normalizeText(item.group).includes(q)) return true;
      return item.keywords?.some((kw) => normalizeText(kw).includes(q)) ?? false;
    });
  }, [items, query]);

  const groupedItems = useMemo<readonly CommandGroup[]>(() => {
    const groupMap = new Map<string, { item: CommandItem; flatIndex: number }[]>();

    filteredItems.forEach((item, flatIndex) => {
      const bucket = groupMap.get(item.group) ?? [];
      bucket.push({ item, flatIndex });
      groupMap.set(item.group, bucket);
    });

    return Array.from(groupMap.entries()).map(([name, groupItems]) => ({
      name,
      items: groupItems,
    }));
  }, [filteredItems]);

  const clearTimers = useCallback(() => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (openState === lastOpenRef.current) return;
    lastOpenRef.current = openState;
    clearTimers();

    if (openState) {
      skipRestoreFocusRef.current = false;
      restoreFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setQuery('');
      setActiveIndex(0);
      setIsVisible(true);
      setIsClosing(false);
    } else if (isVisible) {
      setIsClosing(true);
      closeTimerRef.current = setTimeout(() => {
        setIsVisible(false);
        setIsClosing(false);
        closeTimerRef.current = null;
        const target = restoreFocusRef.current;
        const shouldSkip = skipRestoreFocusRef.current;
        restoreFocusRef.current = null;
        skipRestoreFocusRef.current = false;
        if (!shouldSkip && target && target.isConnected) {
          target.focus({ preventScroll: true });
        }
      }, PALETTE_EXIT_DURATION_MS);
    }
  }, [clearTimers, isVisible, openState]);

  useEffect(() => {
    if (!isVisible || isClosing) return;
    searchInputRef.current?.focus({ preventScroll: true });
    const rafId = window.requestAnimationFrame(() => {
      searchInputRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [isClosing, isVisible]);

  useEffect(() => {
    if (!isVisible || isClosing) return;
    const id = instanceIdRef.current;
    if (!paletteStack.includes(id)) {
      paletteStack.push(id);
    }
    return () => {
      const idx = paletteStack.indexOf(id);
      if (idx !== -1) {
        paletteStack.splice(idx, 1);
      }
    };
  }, [isClosing, isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    return lockBodyScroll();
  }, [isVisible]);

  useEffect(() => {
    if (activeIndex >= filteredItems.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, filteredItems.length]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const selectItem = useCallback(
    (item: CommandItem) => {
      if (item.disabled) return;
      skipRestoreFocusRef.current = true;
      setOpen(false);
      onSelect?.(item);
      item.action();
    },
    [onSelect, setOpen],
  );

  const scrollActiveIntoView = useCallback((index: number) => {
    const target = optionRefs.current.get(index);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ block: 'nearest' });
    }
  }, []);

  useEffect(() => {
    function handleKeydown(event: KeyboardEvent) {
      if (typeof event.key !== 'string') return;
      if (event.isComposing || event.keyCode === 229) return;
      const isCmdK =
        (event.ctrlKey || event.metaKey) &&
        !event.shiftKey &&
        !event.altKey &&
        event.key.toLowerCase() === 'k';
      if (enableGlobalShortcut && isCmdK) {
        if (paletteStack.length > 0 && !isTopMost()) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        setOpen(!openState);
        return;
      }

      if (!openState || !isTopMost()) return;

      if (event.key === 'Escape' && !event.defaultPrevented) {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (filteredItems.length === 0) return;
        const step = event.key === 'ArrowDown' ? 1 : -1;
        let next = activeIndex;
        for (let i = 0; i < filteredItems.length; i += 1) {
          next = (next + step + filteredItems.length) % filteredItems.length;
          if (!filteredItems[next]?.disabled) {
            setActiveIndex(next);
            scrollActiveIntoView(next);
            break;
          }
        }
      } else if (event.key === 'Enter') {
        const active = filteredItems[activeIndex];
        if (active && !active.disabled) {
          event.preventDefault();
          selectItem(active);
        }
      }
    }

    window.addEventListener('keydown', handleKeydown, true);
    return () => window.removeEventListener('keydown', handleKeydown, true);
  }, [
    activeIndex,
    enableGlobalShortcut,
    filteredItems,
    isTopMost,
    openState,
    scrollActiveIntoView,
    selectItem,
    setOpen,
  ]);

  if (!isVisible || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      className={`fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[10vh] pb-6 sm:pt-[14vh] ${
        isClosing ? 'pointer-events-none' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={t('command_palette.action_open_palette')}
    >
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/40 ${
          isClosing ? 'animate-modal-backdrop-out' : 'animate-modal-backdrop-in'
        }`}
      />

      <div
        onClick={(e) => e.stopPropagation()}
        className={`glass-dialog relative z-10 flex max-h-[70vh] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-slate-200/50 dark:border-slate-800/50 ${
          isClosing ? 'animate-modal-out' : 'animate-modal-in'
        }`}
      >
        <div className="relative flex h-14 shrink-0 items-center gap-3 border-b border-slate-200/50 px-4 dark:border-slate-800/60">
          <Search className="h-[18px] w-[18px] shrink-0 text-[var(--color-primary)]" strokeWidth={2.2} />
          <input
            ref={searchInputRef}
            type="text"
            autoFocus
            role="combobox"
            aria-expanded={true}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={filteredItems[activeIndex] ? optionId(activeIndex) : undefined}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={placeholder || t('command_palette.search_placeholder')}
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-slate-900 focus:outline-none dark:text-white"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveIndex(0);
                searchInputRef.current?.focus();
              }}
              aria-label={t('common.clear')}
              className="btn-close-sm shrink-0 cursor-pointer select-none"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2.4} />
            </button>
          )}
          <Kbd
            onClick={() => setOpen(false)}
            className="hidden shrink-0 cursor-pointer sm:inline-flex"
          >
            Esc
          </Kbd>
        </div>

        <div
          id={listboxId}
          className="custom-scrollbar min-h-[120px] flex-1 space-y-2.5 overscroll-contain overflow-y-auto p-2"
          role="listbox"
        >
          {groupedItems.length === 0 ? (
            <div className="py-6">
              <EmptyState
                icon={<Search className="h-5 w-5" strokeWidth={2} />}
                title={emptyTitle || t('command_palette.empty_title')}
                description={emptyDescription || t('command_palette.empty_desc')}
                size="sm"
              />
            </div>
          ) : (
            groupedItems.map((group) => (
              <div key={group.name} className="space-y-0.5">
                <div className="px-2.5 pt-1.5 pb-1 text-[10px] font-extrabold text-slate-400 select-none dark:text-slate-500">
                  {group.name}
                </div>

                {group.items.map(({ item, flatIndex }) => {
                  const isActive = activeIndex === flatIndex;
                  return (
                    <button
                      key={item.id}
                      ref={(el) => {
                        if (el) {
                          optionRefs.current.set(flatIndex, el);
                        } else {
                          optionRefs.current.delete(flatIndex);
                        }
                      }}
                      type="button"
                      id={optionId(flatIndex)}
                      role="option"
                      data-index={flatIndex}
                      aria-selected={isActive}
                      disabled={item.disabled}
                      onMouseMove={() => {
                        if (activeIndex !== flatIndex) setActiveIndex(flatIndex);
                      }}
                      onClick={() => selectItem(item)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left select-none transition-[transform,scale,background-color,box-shadow,opacity] duration-150 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 ${
                        isActive
                          ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)] dark:bg-[var(--color-primary)]/20'
                          : 'text-slate-700 hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          isActive
                            ? 'bg-[var(--color-primary)]/15 text-[var(--color-primary)]'
                            : 'bg-slate-100 text-slate-500 dark:bg-slate-800/80 dark:text-slate-400'
                        }`}
                      >
                        {item.icon ?? <ArrowRight className="h-4 w-4" strokeWidth={2.2} />}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex min-w-0 items-center gap-2">
                          <span className="truncate text-sm font-bold">{item.title}</span>
                        </div>
                        {item.subtitle && (
                          <p className="mt-0.5 truncate text-xs font-semibold text-slate-400 dark:text-slate-500">
                            {item.subtitle}
                          </p>
                        )}
                      </div>

                      {item.badge && (
                        <span
                          className={`hidden shrink-0 text-[11px] font-semibold sm:inline ${
                            isActive
                              ? 'text-[var(--color-primary)]/80'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}

                      {item.shortcut?.length ? (
                        <div className="hidden shrink-0 items-center gap-1 sm:flex">
                          {item.shortcut.map((key, idx) => (
                            <Kbd key={`${item.id}-${key}-${idx}`}>{key}</Kbd>
                          ))}
                        </div>
                      ) : isActive ? (
                        <ArrowRight className="h-4 w-4 shrink-0 opacity-75" strokeWidth={2.2} />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200/60 bg-slate-100/50 px-4 py-2.5 text-[11px] font-bold text-slate-400 select-none dark:border-slate-800/60 dark:bg-slate-950/40 dark:text-slate-500">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd>
              {t('command_palette.hint_navigate')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Kbd>↵</Kbd>
              {t('command_palette.hint_select')}
            </span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <Kbd>Esc</Kbd>
              {t('command_palette.hint_close')}
            </span>
          </div>
          <span className="shrink-0">
            {filteredItems.length} {t('command_palette.results_label')}
          </span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
