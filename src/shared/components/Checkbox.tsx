import { useEffect, useRef, type ReactNode } from 'react';

export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  indeterminate?: boolean;
  disabled?: boolean;
  compact?: boolean;
  label?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
  children?: ReactNode;
}

export function Checkbox({
  checked,
  onChange,
  indeterminate = false,
  disabled = false,
  compact = false,
  label,
  description,
  ariaLabel,
  className = '',
  children,
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate && !checked;
    }
  }, [indeterminate, checked]);

  const active = checked || indeterminate;

  return (
    <label
      className={`group flex cursor-pointer items-center select-none ${
        compact ? 'gap-0' : 'gap-3'
      } ${disabled ? 'pointer-events-none opacity-50' : ''} ${className}`.trim()}
    >
      <span
        className={`relative flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] border-2 transform-gpu transition-[background-color,box-shadow,transform,scale] duration-150 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-active:scale-90 group-has-[:focus-visible]:ring-2 group-has-[:focus-visible]:ring-primary/40 group-has-[:focus-visible]:ring-offset-1 dark:group-has-[:focus-visible]:ring-offset-slate-950 ${
          active
            ? 'border-primary bg-primary shadow-sm shadow-primary/15'
            : 'border-slate-300 bg-white group-hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:group-hover:border-slate-600'
        }`}
      >
        <svg
          viewBox="0 0 16 16"
          fill="none"
          className={`pointer-events-none absolute h-3.5 w-3.5 text-white transition-[opacity] duration-150 ${
            checked ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        >
          <path
            d="M3.5 8.5L6.5 11.5L12.5 4.5"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              strokeDasharray: 24,
              strokeDashoffset: checked ? 0 : 24,
            }}
            className="transition-[stroke-dashoffset] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
        </svg>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          className={`pointer-events-none absolute h-3.5 w-3.5 transform-gpu text-white transition-[transform,scale,opacity] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            !checked && indeterminate
              ? 'scale-100 opacity-100'
              : 'scale-50 opacity-0'
          }`}
          aria-hidden="true"
        >
          <path
            d="M3.5 8H12.5"
            stroke="currentColor"
            strokeWidth={2.6}
            strokeLinecap="round"
          />
        </svg>
      </span>

      <input
        ref={inputRef}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />

      {!compact &&
        (label || description ? (
          <span className="min-w-0 flex-1 text-xs sm:text-sm">
            {label && (
              <span className="block font-semibold leading-tight text-slate-700 dark:text-slate-300">
                {label}
              </span>
            )}
            {description && (
              <span className="mt-0.5 block text-[10px] leading-normal text-slate-400">
                {description}
              </span>
            )}
          </span>
        ) : children ? (
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            {children}
          </span>
        ) : null)}
    </label>
  );
}
