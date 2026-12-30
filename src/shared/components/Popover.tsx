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
import { X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import {
  POPOVER_EXIT_MS,
  getPopoverMotionClass,
  useAnimatedPresence,
} from '@/core/hooks/useAnimatedPresence';

export type PopoverPlacement = 'top' | 'bottom' | 'left' | 'right';
export type PopoverTrigger = 'click' | 'hover';
export type PopoverWidth = 'auto' | 'sm' | 'md' | 'lg';

export interface PopoverProps {
  title?: string;
  description?: string;
  content: ReactNode;
  placement?: PopoverPlacement;
  trigger?: PopoverTrigger;
  width?: PopoverWidth;
  offset?: number;
  showClose?: boolean;
  disabled?: boolean;
  closeOnOutsideClick?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  children: ReactNode;
}

const WIDTH_CLASSES: Record<PopoverWidth, string> = {
  auto: 'max-w-xs',
  sm: 'w-64',
  md: 'w-80',
  lg: 'w-96',
};

export function Popover({
  title,
  description,
  content,
  placement = 'bottom',
  trigger = 'click',
  width = 'sm',
  offset = 8,
  showClose = false,
  disabled = false,
  closeOnOutsideClick = true,
  open: controlledOpen,
  onOpenChange,
  className = '',
  children,
}: PopoverProps) {
  const { t } = useI18n();
  const triggerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const [internalOpen, setInternalOpen] = useState(false);
  const [style, setStyle] = useState<CSSProperties>({
    position: 'fixed',
    zIndex: 85,
    top: -9999,
    left: -9999,
  });
  const [resolvedPlacement, setResolvedPlacement] = useState<PopoverPlacement>(placement);

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const { rendered, closing } = useAnimatedPresence(open, POPOVER_EXIT_MS);

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const updatePosition = useCallback(() => {
    const tEl = triggerRef.current;
    const pEl = panelRef.current;
    if (!tEl || !pEl) return;

    const tRect = tEl.getBoundingClientRect();
    const pWidth = pEl.offsetWidth || 256;
    const pHeight = pEl.offsetHeight || 160;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const spaceBelow = vh - tRect.bottom - offset - 12;
    const spaceAbove = tRect.top - offset - 12;
    const spaceRight = vw - tRect.right - offset - 12;
    const spaceLeft = tRect.left - offset - 12;
    let resolved: PopoverPlacement = placement;

    if (placement === 'bottom' && spaceBelow < pHeight && spaceAbove > spaceBelow) {
      resolved = 'top';
    } else if (placement === 'top' && spaceAbove < pHeight && spaceBelow > spaceAbove) {
      resolved = 'bottom';
    } else if (placement === 'right' && spaceRight < pWidth && spaceLeft > spaceRight) {
      resolved = 'left';
    } else if (placement === 'left' && spaceLeft < pWidth && spaceRight > spaceLeft) {
      resolved = 'right';
    }

    let top = 0;
    let left = 0;
    if (resolved === 'bottom') {
      top = tRect.bottom + offset;
      left = tRect.left + tRect.width / 2 - pWidth / 2;
    } else if (resolved === 'top') {
      top = Math.max(12, tRect.top - offset - Math.min(pHeight, Math.max(160, spaceAbove)));
      left = tRect.left + tRect.width / 2 - pWidth / 2;
    } else if (resolved === 'right') {
      top = tRect.top + tRect.height / 2 - pHeight / 2;
      left = tRect.right + offset;
    } else {
      top = tRect.top + tRect.height / 2 - pHeight / 2;
      left = tRect.left - offset - pWidth;
    }

    left = Math.max(12, Math.min(left, vw - pWidth - 12));
    top = Math.max(12, Math.min(top, vh - Math.min(pHeight, vh - 24) - 12));
    const maxHeight =
      resolved === 'bottom'
        ? Math.max(140, spaceBelow)
        : resolved === 'top'
          ? Math.max(140, spaceAbove)
          : Math.max(160, vh - 24);

    setResolvedPlacement(resolved);
    setStyle({
      position: 'fixed',
      zIndex: 85,
      top,
      left,
      maxWidth: 'calc(100vw - 24px)',
      maxHeight,
      overflowY: 'auto',
    });
  }, [offset, placement]);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    function onMouseDown(e: MouseEvent) {
      if (!closeOnOutsideClick) return;
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && !e.defaultPrevented) {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
      }
    }
    function onScroll(e: Event) {
      if (e.target instanceof Node && panelRef.current?.contains(e.target)) return;
      updatePosition();
    }
    function onResize() {
      updatePosition();
    }
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onResize);
    };
  }, [closeOnOutsideClick, open, setOpen, updatePosition]);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  useEffect(() => clearHoverTimer, []);

  return (
    <div
      ref={triggerRef}
      className={`inline-block align-middle ${className}`.trim()}
      onMouseEnter={() => {
        if (disabled || trigger !== 'hover') return;
        clearHoverTimer();
        setOpen(true);
      }}
      onMouseLeave={() => {
        if (disabled || trigger !== 'hover') return;
        clearHoverTimer();
        hoverTimerRef.current = window.setTimeout(() => setOpen(false), 120);
      }}
      onClick={() => {
        if (disabled || trigger !== 'click') return;
        setOpen(!open);
      }}
    >
      {children}

      {rendered &&
        createPortal(
          <div
            ref={panelRef}
            role="dialog"
            aria-hidden={closing || undefined}
            data-state={closing ? 'closing' : 'open'}
            style={style}
            onMouseEnter={() => {
              if (trigger === 'hover' && !closing) clearHoverTimer();
            }}
            onMouseLeave={() => {
              if (trigger === 'hover' && !closing) {
                clearHoverTimer();
                hoverTimerRef.current = window.setTimeout(() => setOpen(false), 120);
              }
            }}
            onClick={(e) => e.stopPropagation()}
            aria-label={title || undefined}
            className={`glass-popover custom-scrollbar overscroll-contain rounded-xl p-4 text-slate-800 dark:text-slate-100 ${getPopoverMotionClass(
              resolvedPlacement,
              closing,
            )} ${WIDTH_CLASSES[width]}`}
          >
            {(title || description || showClose) && (
              <div className="mb-2 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  {title && (
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {title}
                    </h4>
                  )}
                  {description && (
                    <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {description}
                    </p>
                  )}
                </div>
                {showClose && (
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label={t('common.close')}
                    className="btn-close-sm shrink-0"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </button>
                )}
              </div>
            )}
            <div className="text-xs leading-relaxed font-medium text-slate-600 dark:text-slate-300">
              {content}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
