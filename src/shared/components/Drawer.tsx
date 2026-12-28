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

const EXIT_MS = 200;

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
  const [visible, setVisible] = useState(open);
  const mountedRef = useRef(open);
  const timerRef = useRef<number | null>(null);
  const openRaf1Ref = useRef<number | null>(null);
  const openRaf2Ref = useRef<number | null>(null);
  const openedAtRef = useRef<number>(0);
  const onCloseRef = useRef(onClose);
  const lastPositionRef = useRef<DrawerPosition>(position);
  const lastSizeRef = useRef<DrawerSize>(size);

  onCloseRef.current = onClose;

  if (open) {
    lastPositionRef.current = position;
    lastSizeRef.current = size;
  }

  const clearTimers = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (openRaf1Ref.current !== null) {
      window.cancelAnimationFrame(openRaf1Ref.current);
      openRaf1Ref.current = null;
    }
    if (openRaf2Ref.current !== null) {
      window.cancelAnimationFrame(openRaf2Ref.current);
      openRaf2Ref.current = null;
    }
  }, []);

  useEffect(() => {
    if (open) {
      clearTimers();
      openedAtRef.current = Date.now();
      mountedRef.current = true;
      setMounted(true);
      openRaf1Ref.current = window.requestAnimationFrame(() => {
        openRaf1Ref.current = null;
        openRaf2Ref.current = window.requestAnimationFrame(() => {
          openRaf2Ref.current = null;
          setVisible(true);
        });
      });
    } else if (mountedRef.current) {
      clearTimers();
      setVisible(false);
      timerRef.current = window.setTimeout(() => {
        mountedRef.current = false;
        setMounted(false);
        timerRef.current = null;
      }, EXIT_MS);
    }
    return clearTimers;
  }, [clearTimers, open]);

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

  const transformCls =
    activePosition === 'left'
      ? visible
        ? 'translate-x-0'
        : '-translate-x-full'
      : activePosition === 'bottom'
        ? visible
          ? 'translate-y-0'
          : 'translate-y-full'
        : visible
          ? 'translate-x-0'
          : 'translate-x-full';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Drawer'}
      className={`fixed inset-0 z-[100] flex ${containerCls} ${
        visible ? '' : 'pointer-events-none'
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 touch-manipulation bg-black/45 transition-opacity ${
          visible
            ? 'opacity-100 duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
            : 'opacity-0 duration-[180ms] ease-[cubic-bezier(0.4,0,1,1)]'
        }`}
        onClick={() => {
          if (!closeOnBackdrop || !visible) return;
          if (Date.now() - openedAtRef.current < 180) return;
          onClose();
        }}
      />

      <aside
        className={`relative z-10 flex flex-col overflow-hidden border-slate-200/70 bg-white shadow-2xl transition-transform dark:border-slate-800/70 dark:bg-slate-950 ${sizeCls} ${transformCls} ${
          visible
            ? 'duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
            : 'duration-[180ms] ease-[cubic-bezier(0.4,0,1,1)]'
        } ${className}`.trim()}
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
            onClick={visible ? onClose : undefined}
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
