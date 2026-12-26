import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { Button } from '@/shared/components/Button';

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
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (open) {
      clearTimer();
      setClosing(false);
      setMounted(true);
    } else if (mounted) {
      setClosing(true);
      timerRef.current = window.setTimeout(() => {
        setMounted(false);
        setClosing(false);
        timerRef.current = null;
      }, EXIT_MS);
    }
    return clearTimer;
  }, [clearTimer, mounted, open]);

  useEffect(() => {
    if (!mounted) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && !e.defaultPrevented) {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mounted, onClose]);

  if (!mounted) return null;

  const containerCls =
    position === 'left'
      ? 'justify-start'
      : position === 'bottom'
        ? 'items-end justify-center'
        : 'justify-end';

  const sizeCls =
    position === 'bottom'
      ? 'max-h-[85vh] w-full max-w-2xl rounded-t-xl border-t'
      : `${
          size === 'sm'
            ? 'w-full sm:w-80'
            : size === 'lg'
              ? 'w-full sm:w-[600px]'
              : size === 'full'
                ? 'w-full'
                : 'w-full sm:w-[440px]'
        } h-full ${position === 'left' ? 'border-r' : 'border-l'}`;

  const animName =
    position === 'left'
      ? closing
        ? 'drawerLeftOut'
        : 'drawerLeftIn'
      : position === 'bottom'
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
      className={`fixed inset-0 z-[65] flex ${containerCls}`}
    >
      <div
        className={`absolute inset-0 bg-black/40 ${
          closing ? 'animate-modal-backdrop-out' : 'animate-modal-backdrop-in'
        }`}
        onClick={closeOnBackdrop ? onClose : undefined}
      />

      <aside
        style={{
          animation: `${animName} ${closing ? EXIT_MS : 220}ms ${
            closing ? 'cubic-bezier(0.4, 0, 1, 1)' : 'cubic-bezier(0.16, 1, 0.3, 1)'
          } forwards`,
        }}
        className={`relative z-10 flex flex-col border-slate-200/70 bg-white shadow-xl dark:border-slate-800/70 dark:bg-slate-900 ${sizeCls} ${className}`.trim()}
      >
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-slate-200/60 px-5 py-4 dark:border-slate-800/60">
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
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            aria-label={t('common.close')}
          >
            <X className="h-4 w-4" strokeWidth={2.2} />
          </Button>
        </div>

        <div className="custom-scrollbar flex-1 overflow-y-auto px-5 py-4">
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
