import { useState, type ReactNode } from 'react';
import { AlertTriangle, Info } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { Button } from '@/shared/components/Button';
import { Popover, type PopoverPlacement } from '@/shared/components/Popover';

export type PopconfirmVariant = 'danger' | 'warning' | 'primary';

export interface PopconfirmProps {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: PopconfirmVariant;
  icon?: ReactNode;
  placement?: PopoverPlacement;
  disabled?: boolean;
  loading?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
  className?: string;
  children: ReactNode;
}

const ICON_CONTAINER_CLASSES: Record<PopconfirmVariant, string> = {
  danger: 'bg-rose-500/12 text-rose-500 dark:text-rose-400',
  primary: 'bg-primary/12 text-primary',
  warning: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
};

export function Popconfirm({
  title,
  description,
  confirmText,
  cancelText,
  variant = 'warning',
  icon,
  placement = 'top',
  disabled = false,
  loading = false,
  onConfirm,
  onCancel,
  className = '',
  children,
}: PopconfirmProps) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  const effectiveTitle = title ?? t('popconfirm.default_title');
  const iconNode =
    icon ??
    (variant === 'primary' ? (
      <Info className="h-4 w-4" strokeWidth={2.2} />
    ) : (
      <AlertTriangle className="h-4 w-4" strokeWidth={2.2} />
    ));

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (!loading) setOpen(next);
      }}
      placement={placement}
      width="sm"
      disabled={disabled}
      className={className}
      content={
        <div className="space-y-3">
          <div className="flex items-start gap-2.5">
            <span
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${ICON_CONTAINER_CLASSES[variant]}`}
            >
              {iconNode}
            </span>
            <div className="min-w-0 space-y-0.5">
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                {effectiveTitle}
              </p>
              {description && (
                <p className="text-xs leading-relaxed font-medium text-slate-500 dark:text-slate-400">
                  {description}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-0.5">
            <Button
              variant="cancel"
              size="sm"
              disabled={loading}
              onClick={() => {
                onCancel?.();
                setOpen(false);
              }}
            >
              {cancelText ?? t('common.cancel')}
            </Button>
            <Button
              variant={variant === 'danger' ? 'danger' : 'primary'}
              size="sm"
              loading={loading}
              onClick={() => {
                if (loading) return;
                onConfirm?.();
                setOpen(false);
              }}
            >
              {confirmText ?? t('common.confirm')}
            </Button>
          </div>
        </div>
      }
    >
      {children}
    </Popover>
  );
}
