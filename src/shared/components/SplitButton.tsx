import { useState, type ReactNode } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';
import { buttonClasses } from '@/shared/components/Button';
import {
  DropdownMenu,
  type DropdownMenuItem,
  type DropdownMenuProps,
} from '@/shared/components/DropdownMenu';

export type SplitButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'success'
  | 'info'
  | 'danger';

export type SplitButtonSize = 'sm' | 'md' | 'lg';

export interface SplitButtonProps {
  label: string;
  items: DropdownMenuItem[];
  variant?: SplitButtonVariant;
  size?: SplitButtonSize;
  icon?: ReactNode;
  loading?: boolean;
  disabled?: boolean;
  placement?: DropdownMenuProps['placement'];
  menuWidth?: string;
  onClick?: () => void;
  onItemClick?: (item: DropdownMenuItem) => void;
  className?: string;
}

const DIVIDER_COLOR: Record<SplitButtonVariant, string> = {
  primary: 'bg-white/25',
  secondary: 'bg-primary/25 dark:bg-primary/35',
  outline: 'bg-slate-200 dark:bg-slate-700',
  success: 'bg-white/25',
  info: 'bg-white/25',
  danger: 'bg-white/25',
};

const CONTAINER_BG: Record<SplitButtonVariant, string> = {
  primary: 'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] shadow-xs',
  secondary: 'bg-primary/[0.08] dark:bg-primary/[0.15] border border-primary/[0.20] dark:border-primary/[0.35] shadow-xs',
  outline: 'bg-white dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 shadow-xs',
  success: 'bg-emerald-500 shadow-xs',
  info: 'bg-sky-500 shadow-xs',
  danger: 'bg-rose-500 shadow-xs',
};

const TOGGLE_PADDING: Record<SplitButtonSize, string> = {
  sm: 'px-2 py-1.5',
  md: 'px-2.5 py-2.5',
  lg: 'px-3 py-3 min-[400px]:py-3.5',
};

const ICON_SIZE: Record<SplitButtonSize, string> = {
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-4 w-4',
};

export function SplitButton({
  label,
  items,
  variant = 'primary',
  size = 'md',
  icon,
  loading = false,
  disabled = false,
  placement = 'bottom-right',
  menuWidth = 'w-56',
  onClick,
  onItemClick,
  className = '',
}: SplitButtonProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isDisabled = disabled || loading;

  const containerRadius = size === 'sm' ? 'rounded-lg' : 'rounded-xl';

  return (
    <div
      className={`inline-flex items-stretch overflow-hidden ${containerRadius} ${CONTAINER_BG[variant]} ${
        isDisabled ? 'opacity-50' : ''
      } ${className}`.trim()}
    >
      <button
        type="button"
        disabled={isDisabled}
        onClick={() => !isDisabled && onClick?.()}
        className={buttonClasses({
          variant,
          size,
          className: 'rounded-none border-0 bg-transparent bg-none shadow-none active:scale-100',
        })}
      >
        {loading ? (
          <Loader2 className={`${ICON_SIZE[size]} shrink-0 animate-spin`} strokeWidth={2.2} />
        ) : icon ? (
          <span className="inline-flex shrink-0 items-center">{icon}</span>
        ) : null}
        <span className="whitespace-nowrap">{label}</span>
      </button>

      <span className={`my-1.5 w-px shrink-0 ${DIVIDER_COLOR[variant]}`} aria-hidden="true" />

      <DropdownMenu
        items={items}
        disabled={isDisabled}
        placement={placement}
        widthClassName={menuWidth}
        onItemClick={onItemClick}
        onOpenChange={setMenuOpen}
        trigger={
          <button
            type="button"
            disabled={isDisabled}
            aria-label={`Tùy chọn khác cho ${label}`}
            className={buttonClasses({
              variant,
              size,
              className: `h-full rounded-none border-0 bg-transparent bg-none shadow-none active:scale-100 ${TOGGLE_PADDING[size]}`,
            })}
          >
            <ChevronDown
              className={`${ICON_SIZE[size]} origin-center shrink-0 opacity-85 transition-transform duration-200 ${
                menuOpen ? 'rotate-180' : ''
              }`}
              strokeWidth={2.2}
            />
          </button>
        }
      />
    </div>
  );
}
