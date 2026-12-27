import type { ReactNode } from 'react';
import { Clock, Loader2 } from 'lucide-react';
import { Badge, type BadgeVariant } from '@/shared/components/Badge';

export type TimelineStatus = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export interface TimelineItem {
  id?: string | number;
  title: string;
  description?: string;
  time?: string;
  meta?: string;
  icon?: ReactNode;
  badge?: string;
  badgeVariant?: BadgeVariant;
  status?: TimelineStatus;
  active?: boolean;
}

export interface TimelineProps {
  items: TimelineItem[];
  mode?: 'left' | 'right' | 'alternate';
  size?: 'sm' | 'md';
  pending?: boolean;
  pendingText?: string;
  onItemClick?: (item: TimelineItem) => void;
  className?: string;
}

const NODE_COLORS: Record<TimelineStatus, string> = {
  primary: 'bg-primary text-white',
  success: 'bg-emerald-500 text-white',
  warning: 'bg-amber-500 text-white',
  danger: 'bg-rose-500 text-white',
  info: 'bg-secondary text-white',
  neutral: 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
};

const DOT_COLORS: Record<TimelineStatus, string> = {
  primary: 'bg-primary',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-500',
  info: 'bg-secondary',
  neutral: 'bg-slate-400 dark:bg-slate-500',
};

const PULSE_COLORS: Record<TimelineStatus, string> = {
  primary: 'bg-primary/40',
  success: 'bg-emerald-500/40',
  warning: 'bg-amber-500/40',
  danger: 'bg-rose-500/40',
  info: 'bg-secondary/40',
  neutral: 'bg-slate-400/40',
};

export function Timeline({
  items,
  mode = 'left',
  size = 'md',
  pending = false,
  pendingText,
  onItemClick,
  className = '',
}: TimelineProps) {
  const nodeSizeClass = size === 'sm' ? 'h-7 w-7' : 'h-8.5 w-8.5';
  const clickable = Boolean(onItemClick);

  function renderNode(item: TimelineItem) {
    const status = item.status ?? 'primary';
    return (
      <div className={`relative z-10 flex shrink-0 items-center justify-center ${nodeSizeClass}`}>
        {item.active && (
          <span
            aria-hidden="true"
            className={`animate-step-pulse pointer-events-none absolute inset-0 rounded-full ${PULSE_COLORS[status]}`}
          />
        )}
        {item.icon ? (
          <div
            className={`relative z-10 flex h-full w-full items-center justify-center rounded-full select-none ${NODE_COLORS[status]}`}
          >
            {item.icon}
          </div>
        ) : (
          <div
            className={`relative z-10 h-3.5 w-3.5 rounded-full ring-4 ring-white dark:ring-slate-900 ${DOT_COLORS[status]}`}
          />
        )}
      </div>
    );
  }

  function renderContent(item: TimelineItem, alignRight: boolean) {
    return (
      <div
        role={clickable ? 'button' : undefined}
        tabIndex={clickable ? 0 : undefined}
        onClick={clickable ? () => onItemClick?.(item) : undefined}
        onKeyDown={
          clickable
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onItemClick?.(item);
                }
              }
            : undefined
        }
        className={`min-w-0 rounded-xl transition-[transform,scale,background-color,box-shadow] duration-200 ${
          clickable
            ? '-m-2.5 cursor-pointer p-2.5 outline-none hover:bg-slate-100/80 focus-visible:ring-2 focus-visible:ring-primary/40 active:scale-[0.99] dark:hover:bg-slate-800/50'
            : ''
        } ${alignRight ? 'text-right' : ''}`}
      >
        <div className={`flex flex-wrap items-center gap-2 ${alignRight ? 'justify-end' : ''}`}>
          <h4
            className={`font-extrabold leading-snug tracking-tight text-slate-900 dark:text-white ${
              size === 'sm' ? 'text-xs' : 'text-sm'
            }`}
          >
            {item.title}
          </h4>
          {item.badge && (
            <Badge variant={item.badgeVariant ?? 'neutral'} size="sm" rounded="full">
              {item.badge}
            </Badge>
          )}
        </div>

        {item.description && (
          <p className="mt-1 break-words text-xs font-semibold leading-relaxed text-slate-500 dark:text-slate-400">
            {item.description}
          </p>
        )}

        {(item.time || item.meta) && (
          <div
            className={`mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold text-slate-400 dark:text-slate-500 ${
              alignRight ? 'justify-end' : ''
            }`}
          >
            {item.time && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3 opacity-80" strokeWidth={2} />
                {item.time}
              </span>
            )}
            {item.meta && <span className="font-mono font-semibold">{item.meta}</span>}
          </div>
        )}
      </div>
    );
  }

  return (
    <ol className={`m-0 w-full list-none p-0 ${className}`.trim()}>
      {items.map((item, idx) => {
        const hasNext = idx < items.length - 1 || pending;
        const padBottom = hasNext ? (size === 'md' ? 'pb-6' : 'pb-4') : '';
        const connector = hasNext ? (
          <span
            aria-hidden="true"
            className="my-1.5 min-h-6 w-px flex-1 bg-slate-200 dark:bg-slate-800"
          />
        ) : null;

        if (mode === 'alternate') {
          return (
            <li
              key={item.id ?? idx}
              className="relative grid grid-cols-[auto_1fr] items-start gap-x-4 sm:grid-cols-[1fr_auto_1fr]"
            >
              <div className={`hidden min-w-0 sm:block ${padBottom}`}>
                {idx % 2 === 1 && renderContent(item, true)}
              </div>
              <div className="relative flex flex-col items-center self-stretch">
                {renderNode(item)}
                {connector}
              </div>
              <div className={`min-w-0 ${padBottom}`}>
                <div className="sm:hidden">{renderContent(item, false)}</div>
                {idx % 2 === 0 && <div className="hidden sm:block">{renderContent(item, false)}</div>}
              </div>
            </li>
          );
        }

        if (mode === 'right') {
          return (
            <li key={item.id ?? idx} className="relative flex items-start gap-4">
              <div className={`min-w-0 flex-1 ${padBottom}`}>{renderContent(item, true)}</div>
              <div className="relative flex flex-col items-center self-stretch">
                {renderNode(item)}
                {connector}
              </div>
            </li>
          );
        }

        return (
          <li key={item.id ?? idx} className="relative flex items-start gap-4">
            <div className="relative flex flex-col items-center self-stretch">
              {renderNode(item)}
              {connector}
            </div>
            <div className={`min-w-0 flex-1 pt-0.5 ${padBottom}`}>{renderContent(item, false)}</div>
          </li>
        );
      })}

      {pending && (
        <li
          className={`relative ${
            mode === 'alternate'
              ? 'grid grid-cols-[auto_1fr] items-center gap-x-4 sm:grid-cols-[1fr_auto_1fr]'
              : 'flex items-center gap-4'
          }`}
        >
          {mode === 'alternate' && <div className="hidden sm:block" />}
          {mode === 'right' && (
            <div className="flex-1 text-right text-xs font-bold text-slate-400 dark:text-slate-500">
              {pendingText}
            </div>
          )}
          <div className={`flex items-center justify-center ${nodeSizeClass}`}>
            <Loader2 className="h-4 w-4 animate-spin text-primary" strokeWidth={2} />
          </div>
          {mode !== 'right' && (
            <div className="text-xs font-bold text-slate-400 dark:text-slate-500">
              {pendingText}
            </div>
          )}
        </li>
      )}
    </ol>
  );
}
