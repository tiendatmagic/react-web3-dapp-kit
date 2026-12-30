import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import {
  POPOVER_EXIT_MS,
  getPopoverMotionClass,
  useAnimatedPresence,
} from '@/core/hooks/useAnimatedPresence';
import { Badge, type BadgeVariant } from '@/shared/components/Badge';
import { Button, type ButtonSize, type ButtonVariant } from '@/shared/components/Button';

export interface DropdownMenuItem {
  id?: string;
  label?: string;
  icon?: ReactNode;
  shortcut?: string;
  description?: string;
  disabled?: boolean;
  variant?: 'default' | 'danger' | 'success';
  badge?: string;
  badgeVariant?: BadgeVariant;
  type?: 'item' | 'checkbox' | 'radio' | 'separator' | 'header';
  checked?: boolean;
  radioValue?: string | number;
  action?: (item: DropdownMenuItem) => void;
}

export interface DropdownMenuHeader {
  title: string;
  subtitle?: string;
}

export interface DropdownMenuProps {
  items: DropdownMenuItem[];
  header?: DropdownMenuHeader;
  trigger?: ReactNode;
  triggerText?: string;
  triggerVariant?: ButtonVariant;
  triggerSize?: ButtonSize;
  placement?: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';
  widthClassName?: string;
  disabled?: boolean;
  closeOnSelect?: boolean;
  activeRadioValue?: string | number | null;
  onItemClick?: (item: DropdownMenuItem) => void;
  onCheckboxChange?: (item: DropdownMenuItem, checked: boolean) => void;
  onRadioChange?: (item: DropdownMenuItem, value: string | number) => void;
  onOpenChange?: (open: boolean) => void;
  disableTriggerDimming?: boolean;
  className?: string;
}

export function DropdownMenu({
  items,
  header,
  trigger,
  triggerText,
  triggerVariant = 'outline',
  triggerSize = 'md',
  placement = 'bottom-left',
  widthClassName = 'w-60',
  disabled = false,
  closeOnSelect = true,
  activeRadioValue = null,
  onItemClick,
  onCheckboxChange,
  onRadioChange,
  onOpenChange,
  disableTriggerDimming = false,
  className = '',
}: DropdownMenuProps) {
  const { t } = useI18n();
  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);
  const [openTop, setOpenTop] = useState(false);
  const { rendered, closing } = useAnimatedPresence(open, POPOVER_EXIT_MS);
  const onOpenChangeRef = useRef(onOpenChange);
  onOpenChangeRef.current = onOpenChange;
  openRef.current = open;

  const setMenuOpen = useCallback((next: boolean) => {
    if (openRef.current === next) return;
    openRef.current = next;
    setOpen(next);
    onOpenChangeRef.current?.(next);
  }, []);

  const [menuStyle, setMenuStyle] = useState<CSSProperties>({
    position: 'fixed',
    zIndex: 85,
    top: -9999,
    left: -9999,
  });

  const updatePosition = useCallback(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl) return;
    const rect = triggerEl.getBoundingClientRect();
    const gap = 6;
    const menuWidth = menuRef.current?.offsetWidth ?? 240;
    const menuHeight = menuRef.current?.offsetHeight ?? 260;
    const vh = window.innerHeight;
    const spaceBelow = vh - rect.bottom - gap - 12;
    const spaceAbove = rect.top - gap - 12;
    const preferTop = placement.startsWith('top');
    const shouldOpenTop = preferTop
      ? spaceAbove >= menuHeight || spaceAbove >= spaceBelow
      : spaceBelow < menuHeight && spaceAbove > spaceBelow;

    let left = placement.endsWith('right') ? rect.right - menuWidth : rect.left;
    left = Math.max(12, Math.min(left, window.innerWidth - menuWidth - 12));
    setOpenTop(shouldOpenTop);

    setMenuStyle({
      position: 'fixed',
      zIndex: 85,
      left,
      maxHeight: Math.max(160, shouldOpenTop ? spaceAbove : spaceBelow),
      ...(shouldOpenTop
        ? { bottom: vh - rect.top + gap }
        : { top: rect.bottom + gap }),
    });
  }, [placement]);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
  }, [open, items.length, updatePosition]);

  useEffect(() => {
    if (!open || typeof ResizeObserver === 'undefined' || !menuRef.current) return;
    const ro = new ResizeObserver(() => updatePosition());
    ro.observe(menuRef.current);
    return () => ro.disconnect();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: MouseEvent) {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setMenuOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setMenuOpen(false);
        const focusable = triggerRef.current?.querySelector('button, [role="button"]') as HTMLElement | null;
        focusable?.focus();
      }
    }
    function onScroll(e: Event) {
      if (e.target instanceof Node && menuRef.current?.contains(e.target)) return;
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
  }, [open, setMenuOpen, updatePosition]);

  function handleSelect(item: DropdownMenuItem) {
    if (item.disabled) return;
    if (item.type === 'checkbox') {
      onCheckboxChange?.(item, !item.checked);
      return;
    }
    if (item.type === 'radio' && item.radioValue !== undefined) {
      onRadioChange?.(item, item.radioValue);
      if (closeOnSelect) setMenuOpen(false);
      return;
    }
    item.action?.(item);
    onItemClick?.(item);
    if (closeOnSelect) setMenuOpen(false);
  }

  return (
    <div ref={triggerRef} className={`inline-block ${className}`.trim()}>
      {trigger ? (
        <div
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => !disabled && setMenuOpen(!open)}
          onKeyDown={(e) => {
            if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
              const target = e.target as HTMLElement;
              if (target.closest('button, a')) return;
              e.preventDefault();
              setMenuOpen(!open);
            }
          }}
          className={`h-full ${disabled && !disableTriggerDimming ? 'pointer-events-none opacity-50' : disabled ? 'pointer-events-none' : ''}`.trim()}
        >
          {trigger}
        </div>
      ) : (
        <Button
          variant={triggerVariant}
          size={triggerSize}
          disabled={disabled}
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setMenuOpen(!open)}
        >
          {triggerText || t('common.menu')}
          <ChevronDown
            className={`h-4 w-4 opacity-70 transition-[transform,rotate] duration-150 ${
              open ? 'rotate-180' : ''
            }`}
            strokeWidth={2}
          />
        </Button>
      )}

      {rendered &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            aria-hidden={closing || undefined}
            data-state={closing ? 'closing' : 'open'}
            style={menuStyle}
            className={`glass-popover custom-scrollbar overscroll-contain overflow-y-auto rounded-xl p-1.5 ${getPopoverMotionClass(
              openTop ? 'top' : 'bottom',
              closing,
            )} ${widthClassName}`}
          >
            {header && (
              <div className="mb-1 border-b border-slate-200/60 px-2.5 py-2 dark:border-slate-800/60">
                <div className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                  {header.title}
                </div>
                {header.subtitle && (
                  <div className="truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {header.subtitle}
                  </div>
                )}
              </div>
            )}

            <div className="space-y-0.5">
              {items.map((item, idx) => {
                const key = item.id ?? `${item.type ?? 'item'}-${idx}`;
                if (item.type === 'separator') {
                  return (
                    <div
                      key={key}
                      className="my-1 border-t border-slate-200/60 dark:border-slate-800/60"
                    />
                  );
                }
                if (item.type === 'header') {
                  return (
                    <div key={key} className="form-label px-2.5 py-1.5">
                      {item.label}
                    </div>
                  );
                }

                const isChecked =
                  item.type === 'checkbox'
                    ? Boolean(item.checked)
                    : item.type === 'radio'
                      ? activeRadioValue === item.radioValue
                      : false;

                const colorCls =
                  item.variant === 'danger'
                    ? 'text-rose-600 hover:bg-rose-500/10 dark:text-rose-400'
                    : item.variant === 'success'
                      ? 'text-emerald-600 hover:bg-emerald-500/10 dark:text-emerald-400'
                      : 'text-slate-700 hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-slate-800/70';

                return (
                  <button
                    key={key}
                    type="button"
                    role={
                      item.type === 'checkbox'
                        ? 'menuitemcheckbox'
                        : item.type === 'radio'
                          ? 'menuitemradio'
                          : 'menuitem'
                    }
                    aria-checked={
                      item.type === 'checkbox' || item.type === 'radio' ? isChecked : undefined
                    }
                    disabled={item.disabled}
                    onClick={() => handleSelect(item)}
                    className={`flex w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-semibold select-none transition-[background-color,opacity] duration-150 disabled:pointer-events-none disabled:opacity-45 ${colorCls}`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      {(item.type === 'checkbox' || item.type === 'radio') && (
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center ${
                            item.type === 'radio' ? 'rounded-full' : 'rounded'
                          } border ${
                            isChecked
                              ? 'border-primary bg-primary text-white'
                              : 'border-slate-300 dark:border-slate-600'
                          }`}
                        >
                          {isChecked && <Check className="h-3 w-3" strokeWidth={3} />}
                        </span>
                      )}
                      {item.icon && <span className="shrink-0 opacity-80">{item.icon}</span>}
                      <span className="min-w-0">
                        <span className="block truncate">{item.label}</span>
                        {item.description && (
                          <span className="block truncate text-[11px] font-medium opacity-65">
                            {item.description}
                          </span>
                        )}
                      </span>
                    </span>

                    <span className="flex shrink-0 items-center gap-1.5">
                      {item.badge && (
                        <Badge variant={item.badgeVariant ?? 'neutral'} size="sm">
                          {item.badge}
                        </Badge>
                      )}
                      {item.shortcut && (
                        <span className="font-mono text-[10px] font-semibold text-slate-400">
                          {item.shortcut}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
