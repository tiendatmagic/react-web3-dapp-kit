export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  label?: string;
  labelAlign?: 'left' | 'center' | 'right';
  variant?: 'solid' | 'dashed' | 'gradient';
  className?: string;
}

export function Divider({
  orientation = 'horizontal',
  label,
  labelAlign = 'center',
  variant = 'solid',
  className = '',
}: DividerProps) {
  if (orientation === 'vertical') {
    const styleCls =
      variant === 'dashed'
        ? 'border-l border-dashed border-slate-300 dark:border-slate-700'
        : variant === 'gradient'
          ? 'w-px bg-gradient-to-b from-transparent via-[var(--color-primary)]/40 to-transparent'
          : 'border-l border-slate-200/80 dark:border-slate-800/80';
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={`inline-block h-5 shrink-0 self-center align-middle ${styleCls} ${className}`.trim()}
      />
    );
  }

  const lineCls =
    variant === 'dashed'
      ? 'border-t border-dashed border-slate-300 dark:border-slate-700'
      : variant === 'gradient'
        ? 'h-px bg-gradient-to-r from-transparent via-[var(--color-primary)]/45 to-transparent'
        : 'border-t border-slate-200/80 dark:border-slate-800/80';

  if (!label) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        className={`w-full ${lineCls} ${className}`.trim()}
      />
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={`flex w-full items-center gap-3 ${className}`.trim()}
    >
      {labelAlign !== 'left' && <div className={`flex-1 ${lineCls}`} />}
      <span className="shrink-0 text-xs font-semibold tracking-wide text-slate-500 select-none dark:text-slate-400">
        {label}
      </span>
      {labelAlign !== 'right' && <div className={`flex-1 ${lineCls}`} />}
    </div>
  );
}
