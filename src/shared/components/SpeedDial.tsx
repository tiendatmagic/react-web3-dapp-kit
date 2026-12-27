import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { Plus, X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';

export type SpeedDialDirection = 'up' | 'down' | 'left' | 'right';
export type SpeedDialPosition = 'inline' | 'fixed';
export type SpeedDialActionVariant = 'default' | 'primary' | 'danger' | 'success';

export interface SpeedDialAction {
  readonly id: string;
  readonly label: string;
  readonly icon: ReactNode;
  readonly variant?: SpeedDialActionVariant;
  readonly disabled?: boolean;
}

export interface SpeedDialProps {
  actions: readonly SpeedDialAction[];
  direction?: SpeedDialDirection;
  position?: SpeedDialPosition;
  icon?: ReactNode;
  openIcon?: ReactNode;
  closeOnSelect?: boolean;
  showBackdrop?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onActionClick?: (action: SpeedDialAction) => void;
  className?: string;
}

const ITEM_CLOSE_DURATION_MS = 160;
const OPEN_STAGGER_MS = 35;
const CLOSE_STAGGER_MS = 22;
const MAX_STAGGER_STEPS = 6;

const LIST_POSITION_CLASS: Record<SpeedDialDirection, string> = {
  down: 'top-full left-1/2 -translate-x-1/2 mt-3.5 flex-col items-center',
  left: 'right-full top-1/2 -translate-y-1/2 mr-3.5 flex-row-reverse items-center',
  right: 'left-full top-1/2 -translate-y-1/2 ml-3.5 flex-row items-center',
  up: 'bottom-full left-1/2 -translate-x-1/2 mb-3.5 flex-col-reverse items-center',
};

const ACTION_VARIANT_CLASS: Record<SpeedDialActionVariant, string> = {
  primary:
    'bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-white border-transparent shadow-md shadow-[var(--color-primary)]/20',
  danger: 'bg-rose-500 hover:bg-rose-600 text-white border-transparent shadow-md',
  success: 'bg-emerald-500 hover:bg-emerald-600 text-white border-transparent shadow-md',
  default:
    'bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-700/90 text-slate-700 dark:text-slate-200 hover:text-[var(--color-primary)] shadow-md shadow-slate-900/10 dark:shadow-black/35',
};

export function SpeedDial({
  actions,
  direction = 'up',
  position = 'inline',
  icon,
  openIcon,
  closeOnSelect = true,
  showBackdrop = false,
  disabled = false,
  ariaLabel,
  open,
  defaultOpen = false,
  onOpenChange,
  onActionClick,
  className = '',
}: SpeedDialProps) {
  const { t } = useI18n();
  const rootRef = useRef<HTMLDivElement>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);

  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  const setOpenState = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const close = useCallback(() => {
    if (!isOpen) return;
    setOpenState(false);
  }, [isOpen, setOpenState]);

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (disabled) return;
    setOpenState(!isOpen);
  };

  const handleActionClick = (
    action: SpeedDialAction,
    event: MouseEvent<HTMLButtonElement>,
  ) => {
    event.stopPropagation();
    if (action.disabled) return;
    onActionClick?.(action);
    if (closeOnSelect) {
      close();
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleDocumentClick = (event: globalThis.MouseEvent) => {
      const target = event.target as Node | null;
      if (target && rootRef.current && !rootRef.current.contains(target)) {
        setOpenState(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (document.querySelector('[aria-modal="true"]')) return;
      event.preventDefault();
      setOpenState(false);
    };

    document.addEventListener('click', handleDocumentClick, true);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('click', handleDocumentClick, true);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, setOpenState]);

  const isHorizontal = direction === 'left' || direction === 'right';
  const offsetX = direction === 'right' ? '-16px' : direction === 'left' ? '16px' : '0px';
  const offsetY = direction === 'down' ? '-16px' : direction === 'up' ? '16px' : '0px';
  const maxSteps = Math.min(Math.max(0, actions.length - 1), MAX_STAGGER_STEPS);
  const menuHideDelayMs = ITEM_CLOSE_DURATION_MS + maxSteps * CLOSE_STAGGER_MS;
  const canMorphPlusToClose = icon === undefined && openIcon === undefined;
  const resolvedAriaLabel = ariaLabel || t('speed_dial.quick_actions_aria');

  const wrapperClass = [
    'sd-root',
    position === 'fixed' ? 'fixed right-5 bottom-5 z-[65] inline-flex' : 'relative inline-flex',
    isOpen ? 'is-open' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const labelPositionClass = isHorizontal
    ? 'sd-label-h bottom-full left-1/2 mb-2.5'
    : 'sd-label-v right-full top-1/2 mr-3';

  const content = (
    <>
      {showBackdrop && position === 'fixed' && (
        <div
          aria-hidden="true"
          className={`sd-backdrop fixed inset-0 z-[60] bg-black/35 ${isOpen ? 'is-open' : ''}`}
          onClick={close}
        />
      )}

      <div ref={rootRef} className={wrapperClass}>
        <div
          className={`sd-menu absolute z-20 flex gap-3.5 ${LIST_POSITION_CLASS[direction]}`}
          style={{ '--sd-menu-hide-delay': `${menuHideDelayMs}ms` } as CSSProperties}
          aria-hidden={!isOpen ? true : undefined}
          role="menu"
        >
          {actions.map((action, index) => {
            const openDelayMs = Math.min(index, MAX_STAGGER_STEPS) * OPEN_STAGGER_MS;
            const reverseIndex = Math.max(0, actions.length - 1 - index);
            const closeDelayMs = Math.min(reverseIndex, MAX_STAGGER_STEPS) * CLOSE_STAGGER_MS;
            const variantClass = ACTION_VARIANT_CLASS[action.variant ?? 'default'];

            return (
              <div
                key={action.id}
                className="sd-item relative flex items-center justify-center"
                style={
                  {
                    '--sd-x': offsetX,
                    '--sd-y': offsetY,
                    '--sd-open-delay': `${openDelayMs}ms`,
                    '--sd-close-delay': `${closeDelayMs}ms`,
                  } as CSSProperties
                }
              >
                <span
                  className={`pointer-events-none absolute whitespace-nowrap rounded-lg border border-slate-200/90 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 shadow-md shadow-slate-900/10 select-none dark:border-slate-700/90 dark:bg-slate-900 dark:text-slate-200 dark:shadow-black/35 ${labelPositionClass}`}
                >
                  {action.label}
                </span>

                <button
                  type="button"
                  role="menuitem"
                  disabled={action.disabled}
                  aria-label={action.label}
                  tabIndex={isOpen ? 0 : -1}
                  onClick={(e) => handleActionClick(action, e)}
                  className="sd-action-btn relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/50 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <span
                    className={`sd-action-surface pointer-events-none flex h-full w-full items-center justify-center rounded-full border ${variantClass}`}
                  >
                    <span className="inline-flex h-[18px] w-[18px] items-center justify-center [&>svg]:h-full [&>svg]:w-full">
                      {action.icon}
                    </span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        <span className="relative inline-flex items-center justify-center">
          <span
            aria-hidden="true"
            className="sd-trigger-halo pointer-events-none absolute inset-0 rounded-full bg-[var(--color-primary)]/20"
          />

          <button
            type="button"
            disabled={disabled}
            aria-expanded={isOpen}
            aria-label={resolvedAriaLabel}
            onClick={toggle}
            className="sd-trigger relative z-30 flex h-13 w-13 cursor-pointer items-center justify-center rounded-full select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="sd-trigger-surface pointer-events-none flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-white shadow-lg shadow-[var(--color-primary)]/30">
              {canMorphPlusToClose ? (
                <span className="sd-trigger-icon is-morph inline-flex items-center justify-center">
                  <Plus className="h-6 w-6" strokeWidth={2.2} />
                </span>
              ) : (
                <span className="relative inline-flex h-6 w-6 items-center justify-center">
                  <span
                    className={`sd-icon-layer absolute inline-flex items-center justify-center ${
                      isOpen ? 'scale-50 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100'
                    }`}
                  >
                    {icon ?? <Plus className="h-6 w-6" strokeWidth={2.2} />}
                  </span>
                  <span
                    className={`sd-icon-layer absolute inline-flex items-center justify-center ${
                      isOpen ? 'scale-100 rotate-0 opacity-100' : 'scale-50 -rotate-90 opacity-0'
                    }`}
                  >
                    {openIcon ?? <X className="h-6 w-6" strokeWidth={2.2} />}
                  </span>
                </span>
              )}
            </span>
          </button>
        </span>
      </div>
    </>
  );

  if (position === 'fixed' && typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }

  return content;
}
