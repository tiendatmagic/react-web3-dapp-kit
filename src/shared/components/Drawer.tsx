import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { lockBodyScroll } from '@/core/utils/scroll-lock.utils';

export type DrawerPosition = 'right' | 'left' | 'bottom';
export type DrawerSize = 'sm' | 'md' | 'lg' | 'full';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  position?: DrawerPosition;
  size?: DrawerSize;
  closeOnBackdrop?: boolean;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}

const EXIT_MS = 180;

const SIDE_SIZE_CLASSES: Record<DrawerSize, string> = {
  sm: 'w-full sm:w-80',
  md: 'w-full sm:w-[440px]',
  lg: 'w-full sm:w-[600px]',
  full: 'w-full',
};

const BOTTOM_SIZE_CLASSES: Record<DrawerSize, string> = {
  sm: 'max-w-md',
  md: 'max-w-2xl',
  lg: 'max-w-4xl',
  full: 'max-w-none',
};

export function Drawer({
  open,
  onClose,
  title,
  subtitle,
  position = 'right',
  size = 'md',
  closeOnBackdrop = true,
  footer,
  children,
  className = '',
}: DrawerProps) {
  const { t } = useI18n();
  const [mounted, setMounted] = useState(open);
  const [closing, setClosing] = useState(false);
  const mountedRef = useRef(open);
  const timerRef = useRef<number | null>(null);
  const onCloseRef = useRef(onClose);
  const lastPositionRef = useRef<DrawerPosition>(position);
  const lastSizeRef = useRef<DrawerSize>(size);

  onCloseRef.current = onClose;

  if (open) {
    lastPositionRef.current = position;
    lastSizeRef.current = size;
  }

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (open) {
      clearTimer();
      mountedRef.current = true;
      setClosing(false);
      setMounted(true);
    } else if (mountedRef.current) {
      clearTimer();
      setClosing(true);
      timerRef.current = window.setTimeout(() => {
        mountedRef.current = false;
        setMounted(false);
        setClosing(false);
        timerRef.current = null;
      }, EXIT_MS);
    }
    return clearTimer;
  }, [clearTimer, open]);

  useEffect(() => {
    if (!open) return;
    const releaseScroll = lockBodyScroll();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && !e.defaultPrevented) {
        e.preventDefault();
        onCloseRef.current();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      releaseScroll();
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (!mounted) return null;

  const activePosition = open ? position : lastPositionRef.current;
  const activeSize = open ? size : lastSizeRef.current;

  const containerCls =
    activePosition === 'left'
      ? 'justify-start'
      : activePosition === 'bottom'
        ? 'items-end justify-center'
        : 'justify-end';

  const sizeCls =
    activePosition === 'bottom'
      ? `max-h-[85vh] w-full ${BOTTOM_SIZE_CLASSES[activeSize]} rounded-t-xl border-t`
      : `${SIDE_SIZE_CLASSES[activeSize]} h-full ${activePosition === 'left' ? 'border-r' : 'border-l'}`;

  const animName =
    activePosition === 'left'
      ? closing
        ? 'drawerLeftOut'
        : 'drawerLeftIn'
      : activePosition === 'bottom'
        ? closing
          ? 'drawerBottomOut'
          : 'drawerBottomIn'
        : closing
          ? 'drawerSlideOut'
          : 'drawerSlideIn';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Drawer'}
      className={`fixed inset-0 z-[65] flex ${containerCls} ${
        closing ? 'pointer-events-none' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className={`drawer-backdrop absolute inset-0 bg-black/40 ${
          closing ? 'animate-modal-backdrop-out' : 'animate-modal-backdrop-in'
        }`}
        onClick={closeOnBackdrop && !closing ? onClose : undefined}
      />

      <aside
        style={{
          animation: `${animName} ${closing ? EXIT_MS : 220}ms ${
            closing ? 'cubic-bezier(0.4, 0, 1, 1)' : 'cubic-bezier(0.16, 1, 0.3, 1)'
          } forwards`,
        }}
        className={`drawer-panel glass-dialog relative z-10 flex flex-col overflow-hidden border-slate-200/70 dark:border-slate-800/70 ${sizeCls} ${className}`.trim()}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200/60 px-5 py-4 dark:border-slate-800/60">
          <div className="min-w-0 space-y-0.5">
            {title && (
              <h2 className="truncate text-base font-extrabold text-slate-900 dark:text-white">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={closing ? undefined : onClose}
            aria-label={t('common.close')}
            className="btn-close shrink-0"
          >
            <X className="h-4 w-4" strokeWidth={2.2} />
          </button>
        </div>

        <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-4">
          {children}
        </div>

        {footer && (
          <div className="shrink-0 border-t border-slate-200/60 px-5 py-3.5 dark:border-slate-800/60">
            {footer}
          </div>
        )}
      </aside>
    </div>,
    document.body,
  );
}
