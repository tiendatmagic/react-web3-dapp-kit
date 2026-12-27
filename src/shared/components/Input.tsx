import {
  forwardRef,
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';

interface BaseInputProps {
  label?: string;
  hint?: string;
  error?: string;
  prefixIcon?: ReactNode;
  suffixIcon?: ReactNode;
  containerClassName?: string;
}

export type InputProps = BaseInputProps &
  (
    | ({ multiline?: false } & InputHTMLAttributes<HTMLInputElement>)
    | ({ multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>)
  );

export const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  function Input(
    {
      label,
      hint,
      error,
      prefixIcon,
      suffixIcon,
      containerClassName = '',
      className = '',
      id,
      multiline = false,
      ...rest
    },
    ref,
  ) {
    const { t } = useI18n();
    const generatedId = useId();
    const effectiveId = id ?? generatedId;
    const [showPassword, setShowPassword] = useState(false);

    const { type: rawType, ...restInput } = multiline
      ? ({ type: undefined } as InputHTMLAttributes<HTMLInputElement>)
      : (rest as InputHTMLAttributes<HTMLInputElement>);
    const inputType = !multiline ? rawType : undefined;
    const isPassword = !multiline && inputType === 'password';
    const effectiveType = isPassword ? (showPassword ? 'text' : 'password') : inputType;
    const isInvalid = Boolean(error);
    const messageId = error || hint ? `${effectiveId}-desc` : undefined;
    const errorClass = isInvalid
      ? '!border-rose-500 dark:!border-rose-500 focus:!border-rose-500 focus:!ring-rose-500/20'
      : '';

    const disabled = Boolean(rest.disabled);

    return (
      <div className={`form-field ${containerClassName}`.trim()}>
        {label && (
          <label htmlFor={effectiveId} className="form-label">
            {label}
          </label>
        )}

        <div className="relative w-full">
          {prefixIcon && (
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-3.5 flex items-center text-slate-400 dark:text-slate-500 ${
                multiline ? 'top-3.5' : 'top-1/2 -translate-y-1/2'
              }`}
            >
              {prefixIcon}
            </span>
          )}

          {multiline ? (
            <textarea
              ref={ref as React.Ref<HTMLTextAreaElement>}
              id={effectiveId}
              aria-invalid={isInvalid || undefined}
              aria-describedby={messageId}
              className={`form-textarea ${prefixIcon ? 'pl-10' : ''} ${errorClass} ${className}`.trim()}
              {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
            />
          ) : (
            <input
              ref={ref as React.Ref<HTMLInputElement>}
              id={effectiveId}
              {...restInput}
              type={effectiveType}
              aria-invalid={isInvalid || undefined}
              aria-describedby={messageId}
              className={`form-input ${prefixIcon ? 'pl-10' : ''} ${
                isPassword ? 'pr-11' : suffixIcon ? 'pr-16' : ''
              } ${errorClass} ${className}`.trim()}
            />
          )}

          {!multiline && isPassword ? (
            <button
              type="button"
              disabled={disabled}
              aria-label={showPassword ? t('common.hide_password') : t('common.show_password')}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-slate-400 select-none transition-[opacity,transform,scale,background-color] duration-150 hover:bg-slate-200/50 hover:text-slate-600 active:scale-90 disabled:cursor-not-allowed disabled:opacity-50 dark:text-slate-500 dark:hover:bg-slate-800/50 dark:hover:text-slate-300"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4 shrink-0" strokeWidth={2} />
              ) : (
                <Eye className="h-4 w-4 shrink-0" strokeWidth={2} />
              )}
            </button>
          ) : !multiline && suffixIcon ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 flex -translate-y-1/2 items-center text-slate-400 dark:text-slate-500"
            >
              {suffixIcon}
            </span>
          ) : null}
        </div>

        {error ? (
          <p id={messageId} className="text-xs font-semibold text-rose-500">{error}</p>
        ) : hint ? (
          <p id={messageId} className="text-xs font-medium text-slate-400 dark:text-slate-500">{hint}</p>
        ) : null}
      </div>
    );
  },
);
