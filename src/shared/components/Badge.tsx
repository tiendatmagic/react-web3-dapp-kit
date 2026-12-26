import type { HTMLAttributes } from 'react';

export type BadgeVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'neutral'
  | 'ultra';

export type BadgeSize = 'sm' | 'md' | 'lg';
export type BadgeRounded = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  rounded?: BadgeRounded;
  pulse?: boolean;
  interactive?: boolean;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  primary:
    'bg-primary/10 dark:bg-primary/20 text-primary border border-primary/20 dark:border-primary/30',
  secondary:
    'bg-secondary/10 dark:bg-secondary/20 text-secondary border border-secondary/20 dark:border-secondary/30',
  success:
    'bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 dark:border-emerald-500/30',
  warning:
    'bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/20 dark:border-amber-500/30',
  danger:
    'bg-rose-500/10 dark:bg-rose-500/20 text-rose-500 dark:text-rose-400 border border-rose-500/20 dark:border-rose-500/30',
  info:
    'bg-secondary/[0.08] dark:bg-secondary/15 text-secondary border border-secondary/15 dark:border-secondary/25',
  neutral:
    'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-700/50',
  ultra:
    'bg-gradient-to-r from-[var(--color-primary)]/15 to-[var(--color-secondary)]/15 text-primary border border-primary/20 dark:border-primary/30 dark:text-white',
};

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: 'text-[10px] px-1.5 py-0.5',
  md: 'text-xs px-2.5 py-0.5',
  lg: 'text-sm px-3 py-1',
};

const ROUNDED_CLASSES: Record<BadgeRounded, string> = {
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  full: 'rounded-full',
};

export function Badge({
  variant = 'primary',
  size = 'md',
  rounded = 'xl',
  pulse = false,
  interactive = false,
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center justify-center font-extrabold leading-none select-none',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        ROUNDED_CLASSES[rounded],
        pulse ? 'animate-pulse' : '',
        interactive
          ? 'cursor-pointer hover:opacity-85 active:scale-95 transition-[transform,scale,background-color,box-shadow,opacity] duration-200'
          : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </span>
  );
}
