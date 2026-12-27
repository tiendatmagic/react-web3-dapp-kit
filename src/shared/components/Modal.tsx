import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { lockBodyScroll } from '@/core/utils/scroll-lock.utils';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  size?: ModalSize;
  showHeader?: boolean;
  closeOnBackdrop?: boolean;
  className?: string;
  children: ReactNode;
}

const SIZE_CLASSES: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-2xl',
};

const modalStack: string[] = [];

export function Modal({
  open,
  onClose,
  title,
  size = 'md',
  showHeader = true,
  closeOnBackdrop = true,
  className = '',
  children,
}: ModalProps) {
  const { t } = useI18n();
  const modalId = useId();
  const [rendered, setRendered] = useState(open);
  const [closing, setClosing] = useState(false);
  const onCloseRef = useRef(onClose);
  const lastSizeRef = useRef<ModalSize>(size);
  onCloseRef.current = onClose;

  if (open) {
    lastSizeRef.current = size;
  }

  useEffect(() => {
    if (open) {
      setRendered(true);
      setClosing(false);
      return;
    }
    if (rendered) {
      setClosing(true);
      const timer = window.setTimeout(() => {
        setRendered(false);
        setClosing(false);
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, [open, rendered]);

  useEffect(() => {
    if (!open) return;

    modalStack.push(modalId);
    const releaseScroll = lockBodyScroll();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && !e.defaultPrevented && modalStack[modalStack.length - 1] === modalId) {
        e.preventDefault();
        e.stopPropagation();
        onCloseRef.current();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      const idx = modalStack.lastIndexOf(modalId);
      if (idx !== -1) modalStack.splice(idx, 1);
      document.removeEventListener('keydown', handleKeyDown);
      releaseScroll();
    };
  }, [modalId, open]);

  if (!rendered) return null;

  const activeSize = open ? size : lastSizeRef.current;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className={`fixed inset-0 z-[70] flex items-center justify-center p-4 ${
        closing ? 'pointer-events-none' : ''
      }`}
    >
      <div
        aria-hidden="true"
        onClick={closeOnBackdrop && !closing ? onClose : undefined}
        className={`fixed inset-0 bg-black/40 ${
          closing ? 'animate-modal-backdrop-out' : 'animate-modal-backdrop-in'
        }`}
      />

      <div
        className={`glass-dialog relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-xl border border-slate-200/60 text-slate-800 dark:border-slate-800/60 dark:text-slate-200 ${
          SIZE_CLASSES[activeSize]
        } ${closing ? 'animate-modal-out' : 'animate-modal-in'} ${className}`.trim()}
      >
        {showHeader && (
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 px-4 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-3.5 dark:border-slate-800/60">
            <h3 className="min-w-0 flex-1 text-base font-extrabold break-words text-slate-800 [overflow-wrap:anywhere] dark:text-white">
              {title}
            </h3>
            <button
              type="button"
              onClick={closing ? undefined : onClose}
              aria-label={t('common.close')}
              className="btn-close shrink-0"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        )}

        <div className="custom-scrollbar min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-4 py-4 text-left sm:px-6 sm:py-5 sm:pb-6">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
