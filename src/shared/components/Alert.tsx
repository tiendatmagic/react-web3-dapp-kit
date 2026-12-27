import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AlertTriangle, Check, Info, X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';

export type AlertType = 'info' | 'success' | 'warning' | 'error';
export type AlertVariant = 'soft' | 'bordered' | 'accent';
export type AlertSize = 'sm' | 'md';

export interface AlertProps {
  type?: AlertType;
  variant?: AlertVariant;
  size?: AlertSize;
  title?: string;
  message?: string;
  icon?: ReactNode;
  dismissible?: boolean;
  onClose?: () => void;
  className?: string;
  children?: ReactNode;
}

const ALERT_CLASS_MAP: Record<AlertType, Record<AlertVariant, string>> = {
  info: {
    soft: 'alert-info-soft',
    accent: 'alert-info-accent',
    bordered: 'alert-info-bordered',
  },
  success: {
    soft: 'alert-success-soft',
    accent: 'alert-success-accent',
    bordered: 'alert-success-bordered',
  },
  warning: {
    soft: 'alert-warning-soft',
    accent: 'alert-warning-accent',
    bordered: 'alert-warning-bordered',
  },
  error: {
    soft: 'alert-error-soft',
    accent: 'alert-error-accent',
    bordered: 'alert-error-bordered',
  },
};

export function Alert({
  type = 'info',
  variant = 'soft',
  size = 'md',
  title,
  message,
  icon,
  dismissible = false,
  onClose,
  className = '',
  children,
}: AlertProps) {
  const { t } = useI18n();
  const [closing, setClosing] = useState(false);
  const [hidden, setHidden] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (hidden) return null;

  const isCircledIcon = !icon && (type === 'error' || type === 'success');

  function handleClose() {
    if (closing) return;
    setClosing(true);
    timerRef.current = window.setTimeout(() => {
      setHidden(true);
      timerRef.current = null;
      onClose?.();
    }, 220);
  }

  function renderIcon() {
    if (icon) return icon;
    const iconCls = isCircledIcon
      ? size === 'sm'
        ? 'h-2.5 w-2.5'
        : 'h-3 w-3'
      : size === 'sm'
        ? 'h-4 w-4'
        : 'h-5 w-5';
    const sw = isCircledIcon ? 2.5 : 2;
    switch (type) {
      case 'success':
        return <Check className={iconCls} strokeWidth={sw} />;
      case 'warning':
        return <AlertTriangle className={iconCls} strokeWidth={sw} />;
      case 'error':
        return <X className={iconCls} strokeWidth={sw} />;
      default:
        return <Info className={iconCls} strokeWidth={sw} />;
    }
  }

  const iconWrapperColor =
    type === 'success'
      ? `text-emerald-600 dark:text-emerald-400 ${isCircledIcon ? 'rounded-full bg-emerald-500/15 dark:bg-emerald-500/20' : ''}`
      : type === 'error'
        ? `text-rose-600 dark:text-rose-400 ${isCircledIcon ? 'rounded-full bg-rose-500/15 dark:bg-rose-500/20' : ''}`
        : type === 'warning'
          ? 'text-amber-600 dark:text-amber-400'
          : 'text-sky-600 dark:text-sky-400';

  return (
    <div
      className={`grid w-full transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        closing ? 'pointer-events-none grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'
      } ${className}`.trim()}
    >
      <div className="h-full overflow-hidden">
        <div
          role={type === 'error' ? 'alert' : 'status'}
          className={`relative flex h-full rounded-xl transform-gpu transition-[transform,scale,opacity,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            size === 'sm' ? 'gap-2.5 px-3 py-2.5' : 'gap-3 px-3.5 py-3'
          } ${title ? 'items-start' : 'items-center'} ${
            closing ? 'scale-[0.98]' : 'scale-100'
          } ${ALERT_CLASS_MAP[type][variant]}`}
        >
          <div
            className={`flex shrink-0 items-center justify-center ${
              size === 'sm' ? 'h-4.5 w-4.5' : 'h-5 w-5'
            } ${title && size === 'sm' ? 'mt-px' : ''} ${iconWrapperColor}`}
          >
            {renderIcon()}
          </div>

          <div
            className={`min-w-0 flex-1 font-medium opacity-90 ${
              size === 'sm' ? 'text-xs' : 'text-xs sm:text-sm'
            } ${title ? 'leading-relaxed' : 'leading-5'}`}
          >
            {title && (
              <h4
                className={`mb-0.5 font-extrabold leading-5 tracking-tight opacity-100 ${
                  size === 'sm' ? 'text-xs' : 'text-xs sm:text-sm'
                }`}
              >
                {title}
              </h4>
            )}
            {message && <p className={title ? 'leading-relaxed' : 'leading-5'}>{message}</p>}
            {children}
          </div>

          {dismissible && (
            <button
              type="button"
              onClick={handleClose}
              aria-label={t('common.close')}
              className={`flex shrink-0 cursor-pointer items-center justify-center rounded-lg opacity-70 select-none transition-[transform,scale,background-color,opacity] duration-150 hover:bg-black/10 hover:opacity-100 active:scale-95 dark:hover:bg-white/15 ${
                size === 'sm' ? 'h-5 w-5' : '-my-0.5 h-6 w-6 sm:-my-1 sm:h-7 sm:w-7'
              }`}
            >
              <X className={size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5 sm:h-4 sm:w-4'} strokeWidth={2} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
