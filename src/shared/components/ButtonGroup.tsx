import type { ReactNode } from 'react';

export interface ButtonGroupOption<T extends string | number = string> {
  value: T;
  label?: string;
  icon?: ReactNode;
  disabled?: boolean;
  ariaLabel?: string;
}

export interface ButtonGroupProps<T extends string | number = string> {
  options?: readonly ButtonGroupOption<T>[];
  value?: T | T[] | null;
  onChange?: (value: T | T[]) => void;
  multiple?: boolean;
  orientation?: 'horizontal' | 'vertical';
  attached?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'outline' | 'secondary' | 'primary';
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
}

const SIZE_CLASSES = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-11 px-5 text-sm gap-2',
} as const;

export function ButtonGroup<T extends string | number = string>({
  options,
  value = null,
  onChange,
  multiple = false,
  orientation = 'horizontal',
  attached = true,
  size = 'md',
  variant = 'outline',
  fullWidth = false,
  disabled = false,
  className = '',
  children,
}: ButtonGroupProps<T>) {
  if (!options || options.length === 0) {
    const childContainerCls = attached
      ? orientation === 'vertical'
        ? `inline-flex flex-col items-stretch btn-group-attached-vertical ${fullWidth ? 'w-full' : ''}`
        : `inline-flex flex-row items-center btn-group-attached ${fullWidth ? 'w-full' : ''}`
      : `inline-flex flex-wrap gap-2 ${
          orientation === 'vertical' ? 'flex-col items-stretch' : 'flex-row items-center'
        } ${fullWidth ? 'w-full' : ''}`;

    return (
      <div
        role="group"
        aria-disabled={disabled || undefined}
        className={`${childContainerCls} ${disabled ? 'pointer-events-none opacity-50' : ''} ${className}`.trim()}
      >
        {children}
      </div>
    );
  }

  function isSelected(optVal: T): boolean {
    if (Array.isArray(value)) return value.includes(optVal);
    return value === optVal;
  }

  function handleClick(opt: ButtonGroupOption<T>) {
    if (disabled || opt.disabled || !onChange) return;
    if (multiple) {
      const current = Array.isArray(value) ? value : [];
      const next = current.includes(opt.value)
        ? current.filter((v) => v !== opt.value)
        : [...current, opt.value];
      onChange(next);
    } else {
      onChange(opt.value);
    }
  }

  const containerCls = attached
    ? `inline-flex ${
        orientation === 'vertical' ? 'flex-col' : 'flex-row'
      } ${fullWidth ? 'w-full' : ''} overflow-hidden rounded-xl border border-slate-200/70 dark:border-slate-800/70`
    : `inline-flex flex-wrap gap-2 ${
        orientation === 'vertical' ? 'flex-col items-stretch' : 'flex-row items-center'
      } ${fullWidth ? 'w-full' : ''}`;

  return (
    <div role="group" className={`${containerCls} ${className}`.trim()}>
      {options.map((opt, idx) => {
        const active = isSelected(opt.value);
        const isDisabled = disabled || Boolean(opt.disabled);

        let visualCls = '';
        if (active) {
          if (variant === 'primary') {
            visualCls =
              'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-white';
          } else {
            visualCls =
              'bg-primary/[0.12] text-primary dark:bg-primary/[0.2]';
          }
        } else {
          visualCls =
            'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:bg-slate-800';
        }

        const borderCls = attached
          ? idx > 0
            ? orientation === 'vertical'
              ? 'border-t border-slate-200/70 dark:border-slate-800/70'
              : 'border-l border-slate-200/70 dark:border-slate-800/70'
            : ''
          : `rounded-xl border ${
              active
                ? 'border-primary/40'
                : 'border-slate-200/70 dark:border-slate-800/70'
            }`;

        return (
          <button
            key={String(opt.value)}
            type="button"
            aria-pressed={active}
            aria-label={opt.ariaLabel ?? opt.label}
            disabled={isDisabled}
            onClick={() => handleClick(opt)}
            className={`inline-flex items-center justify-center font-bold whitespace-nowrap outline-none select-none transition-[transform,scale,background-color,opacity] duration-150 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45 ${
              SIZE_CLASSES[size]
            } ${fullWidth ? 'flex-1' : ''} ${visualCls} ${borderCls}`}
          >
            {opt.icon && <span className="shrink-0">{opt.icon}</span>}
            {opt.label && <span>{opt.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
