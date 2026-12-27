import type { ReactNode } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { Button, type ButtonVariant } from '@/shared/components/Button';
import { Modal, type ModalSize } from '@/shared/components/Modal';

export interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  confirmVariant?: Extract<ButtonVariant, 'primary' | 'danger' | 'secondary'>;
  size?: ModalSize;
  loading?: boolean;
  confirmDisabled?: boolean;
  children?: ReactNode;
}

const noop = () => undefined;

export function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmText,
  cancelText,
  confirmVariant = 'danger',
  size = 'md',
  loading = false,
  confirmDisabled = false,
  children,
}: ConfirmModalProps) {
  const { t } = useI18n();

  return (
    <Modal
      open={open}
      onClose={loading ? noop : onClose}
      size={size}
      showHeader={false}
      closeOnBackdrop={!loading}
      title={title}
    >
      <div className="relative text-center">
        <button
          type="button"
          disabled={loading}
          onClick={onClose}
          aria-label={t('common.close')}
          className="btn-close absolute -top-1 -right-1"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>

        <div
          className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full ${
            confirmVariant === 'danger'
              ? 'bg-rose-500/10 text-rose-500'
              : 'bg-primary/10 text-primary'
          }`}
        >
          <AlertTriangle className="h-6 w-6" strokeWidth={2} />
        </div>

        <h4 className="mb-2 text-base font-extrabold text-slate-900 dark:text-white">
          {title}
        </h4>

        {description && (
          <p className="mb-5 text-xs font-semibold leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
            {description}
          </p>
        )}

        {children && <div className="mb-5 text-left">{children}</div>}

        <div className="flex gap-3">
          <Button
            variant="cancel"
            onClick={onClose}
            disabled={loading}
            className="flex-1"
          >
            {cancelText ?? t('common.cancel')}
          </Button>
          <Button
            variant={confirmVariant}
            onClick={onConfirm}
            loading={loading}
            disabled={confirmDisabled}
            className="flex-1"
          >
            {confirmText ?? t('common.confirm')}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
