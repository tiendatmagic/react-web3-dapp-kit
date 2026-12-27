import type { ReactNode } from 'react';

export interface RadioProps<T extends string | number = string> {
  checked: boolean;
  value: T;
  name?: string;
  onChange: (value: T) => void;
  disabled?: boolean;
  label?: string;
  description?: string;
  className?: string;
  children?: ReactNode;
}

export function Radio<T extends string | number = string>({
  checked,
  value,
  name,
  onChange,
  disabled = false,
  label,
  description,
  className = '',
  children,
}: RadioProps<T>) {
  return (
    <label
      className={`group flex cursor-pointer items-center gap-3 select-none ${
        disabled ? 'pointer-events-none opacity-50' : ''
      } ${className}`.trim()}
    >
      <span
        className={`relative grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 transition-[background-color,box-shadow] duration-200 group-has-[:focus-visible]:ring-2 group-has-[:focus-visible]:ring-primary/40 group-has-[:focus-visible]:ring-offset-1 dark:group-has-[:focus-visible]:ring-offset-slate-950 ${
          checked
            ? 'border-primary bg-white shadow-sm shadow-primary/15 dark:bg-slate-900'
            : 'border-slate-300 bg-white group-hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:group-hover:border-slate-500'
        }`}
      >
        <span
          className={`pointer-events-none block h-2.5 w-2.5 shrink-0 rounded-full bg-primary transition-[transform,scale,opacity] duration-150 ease-out ${
            checked ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`}
        />
      </span>

      <input
        type="radio"
        name={name}
        value={String(value)}
        checked={checked}
        disabled={disabled}
        onChange={() => onChange(value)}
        className="sr-only"
      />

      {label || description || children ? (
        <span className="min-w-0 flex-1 text-xs sm:text-sm">
          {label && (
            <span className="flex flex-wrap items-center gap-1.5 font-semibold leading-tight text-slate-700 dark:text-slate-300">
              <span>{label}</span>
              {children}
            </span>
          )}
          {!label && children && (
            <span className="block font-semibold text-slate-700 dark:text-slate-300">
              {children}
            </span>
          )}
          {description && (
            <span className="mt-0.5 block text-[10px] leading-normal text-slate-400">
              {description}
            </span>
          )}
        </span>
      ) : null}
    </label>
  );
}
