import { useId } from 'react';

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  type?: 'inline' | 'full';
  label?: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}

export function Switch({
  checked,
  onChange,
  type = 'inline',
  label,
  description,
  disabled = false,
  className = '',
}: SwitchProps) {
  const inputId = useId();
  const control = (
    <label
      htmlFor={inputId}
      className={`group relative inline-flex shrink-0 cursor-pointer items-center select-none ${
        disabled ? 'pointer-events-none opacity-50' : ''
      } ${type === 'inline' ? className : ''}`.trim()}
    >
      <input
        id={inputId}
        type="checkbox"
        role="switch"
        aria-checked={checked}
        aria-label={type === 'full' ? label : undefined}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <span
        className={`relative flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-[background-color,box-shadow] duration-200 ease-out group-has-[:focus-visible]:ring-2 group-has-[:focus-visible]:ring-primary/40 group-has-[:focus-visible]:ring-offset-1 dark:group-has-[:focus-visible]:ring-offset-slate-950 ${
          checked
            ? 'bg-primary shadow-xs shadow-primary/20'
            : 'bg-slate-200 ring-1 ring-inset ring-slate-300/80 dark:bg-slate-800 dark:ring-slate-700/80'
        }`}
      >
        <span
          className={`pointer-events-none h-5 w-5 rounded-full bg-white shadow-xs transform-gpu transition-[transform,translate,scale] duration-200 ease-[var(--ease-spring-snappy)] group-active:scale-x-110 group-active:scale-y-95 ${
            checked ? 'origin-right translate-x-5' : 'origin-left translate-x-0'
          }`}
        />
      </span>
      {type === 'inline' && label && (
        <span className="ml-3 text-sm font-semibold text-slate-700 select-none dark:text-slate-300">
          {label}
        </span>
      )}
    </label>
  );

  if (type === 'full') {
    return (
      <div
        className={`flex w-full items-center justify-between rounded-xl border border-slate-200/50 bg-slate-100 p-4 select-none dark:border-slate-800/80 dark:bg-slate-950/60 ${
          disabled ? 'opacity-50' : ''
        } ${className}`.trim()}
      >
        <label
          htmlFor={inputId}
          className={`min-w-0 flex-1 space-y-0.5 pr-4 select-none ${
            disabled ? 'pointer-events-none' : 'cursor-pointer'
          }`}
        >
          {label && (
            <span className="block text-xs font-bold text-slate-800 select-none dark:text-white">
              {label}
            </span>
          )}
          {description && (
            <span className="block text-xs font-semibold leading-tight text-slate-400 select-none">
              {description}
            </span>
          )}
        </label>
        {control}
      </div>
    );
  }

  return control;
}
