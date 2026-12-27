import { useState } from 'react';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape = 'circle' | 'square';
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away';

export interface AvatarItem {
  src?: string;
  name?: string;
  status?: AvatarStatus;
}

export interface AvatarProps {
  src?: string;
  name?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
  status?: AvatarStatus;
  avatars?: AvatarItem[];
  max?: number;
  showStatusInStack?: boolean;
  className?: string;
}

const SINGLE_SIZE_CLASSES: Record<AvatarSize, string> = {
  xs: 'h-7 w-7 text-[10px]',
  sm: 'h-9 w-9 text-xs',
  md: 'h-11 w-11 text-sm',
  lg: 'h-14 w-14 text-base',
  xl: 'h-18 w-18 text-xl',
};

const SQUARE_RADIUS_CLASSES: Record<AvatarSize, string> = {
  xs: 'rounded-[8px]',
  sm: 'rounded-[10px]',
  md: 'rounded-xl',
  lg: 'rounded-xl',
  xl: 'rounded-xl',
};

const STATUS_SIZE_CLASSES: Record<AvatarSize, string> = {
  xs: 'h-2 w-2 ring-[1.5px]',
  sm: 'h-2.5 w-2.5 ring-2',
  md: 'h-3 w-3 ring-2',
  lg: 'h-3.5 w-3.5 ring-2',
  xl: 'h-4 w-4 ring-[2.5px]',
};

const STATUS_COLOR_CLASSES: Record<AvatarStatus, string> = {
  online: 'bg-emerald-500',
  offline: 'bg-slate-400',
  busy: 'bg-rose-500',
  away: 'bg-amber-500',
};

const STACK_OVERLAP_CLASSES: Record<AvatarShape, Record<AvatarSize, string>> = {
  circle: {
    xs: '-space-x-2',
    sm: '-space-x-2.5',
    md: '-space-x-3',
    lg: '-space-x-3.5',
    xl: '-space-x-4',
  },
  square: {
    xs: '-space-x-1.5',
    sm: '-space-x-2',
    md: '-space-x-2.5',
    lg: '-space-x-3',
    xl: '-space-x-3.5',
  },
};

function getInitials(name?: string): string {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function SingleAvatar({
  src,
  name,
  size,
  shape,
  status,
  ring = false,
  stacked = false,
}: {
  src?: string;
  name?: string;
  size: AvatarSize;
  shape: AvatarShape;
  status?: AvatarStatus;
  ring?: boolean;
  stacked?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src) && failedSrc !== src;
  const radiusCls = shape === 'circle' ? 'rounded-full' : SQUARE_RADIUS_CLASSES[size];

  const motion = (
    <div
      className={`relative inline-flex shrink-0 transform-gpu items-center justify-center transition-[transform,translate,scale] duration-500 ease-[cubic-bezier(0.34,1.25,0.64,1)] ${SINGLE_SIZE_CLASSES[size]} ${radiusCls} ${
        ring ? 'ring-2 ring-white dark:ring-slate-900' : ''
      } ${
        stacked
          ? 'group-hover/stack-item:-translate-y-2 group-hover/stack-item:scale-110 active:scale-95'
          : 'group-hover/avatar:-translate-y-1.5 group-hover/avatar:scale-110 active:scale-95'
      }`}
    >
      <div
        className={`flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--color-primary)]/15 to-[var(--color-secondary)]/20 font-extrabold text-primary select-none ${radiusCls}`}
      >
        {showImage ? (
          <img
            src={src}
            alt={name || 'Avatar'}
            onError={() => setFailedSrc(src ?? null)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span>{getInitials(name)}</span>
        )}
      </div>

      {status && (
        <span
          aria-label={status}
          className={`absolute right-0 bottom-0 transform-gpu rounded-full ring-white transition-[transform,scale] duration-500 ease-[cubic-bezier(0.34,1.25,0.64,1)] dark:ring-slate-900 ${
            stacked ? 'group-hover/stack-item:scale-110' : 'group-hover/avatar:scale-110'
          } ${STATUS_SIZE_CLASSES[size]} ${STATUS_COLOR_CLASSES[status]}`}
        />
      )}
    </div>
  );

  if (stacked) {
    return (
      <div className="group/stack-item relative inline-flex cursor-pointer hover:z-30">
        {motion}
      </div>
    );
  }

  return (
    <div className="group/avatar -m-1.5 inline-flex cursor-pointer p-1.5">
      {motion}
    </div>
  );
}

export function Avatar({
  src,
  name,
  size = 'md',
  shape = 'circle',
  status,
  avatars,
  max = 4,
  showStatusInStack = false,
  className = '',
}: AvatarProps) {
  if (avatars && avatars.length > 0) {
    const safeMax = Math.max(0, max);
    const visible = avatars.slice(0, safeMax);
    const extra = Math.max(0, avatars.length - safeMax);
    const radiusCls = shape === 'circle' ? 'rounded-full' : SQUARE_RADIUS_CLASSES[size];

    return (
      <div className={`inline-flex items-center px-1 py-2 ${STACK_OVERLAP_CLASSES[shape][size]} ${className}`.trim()}>
        {visible.map((item, idx) => (
          <SingleAvatar
            key={`${item.name ?? item.src ?? idx}-${idx}`}
            src={item.src}
            name={item.name}
            size={size}
            shape={shape}
            status={showStatusInStack ? item.status : undefined}
            ring
            stacked
          />
        ))}
        {extra > 0 && (
          <div className="group/stack-counter relative inline-flex cursor-pointer hover:z-30">
            <div
              className={`relative inline-flex shrink-0 transform-gpu items-center justify-center bg-slate-100 font-bold text-slate-700 ring-2 ring-white select-none transition-[transform,translate,scale,background-color] duration-500 ease-[cubic-bezier(0.34,1.25,0.64,1)] group-hover/stack-counter:-translate-y-2 group-hover/stack-counter:scale-110 group-hover/stack-counter:bg-slate-200 active:scale-95 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-900 dark:group-hover/stack-counter:bg-slate-700 ${SINGLE_SIZE_CLASSES[size]} ${radiusCls}`}
            >
              +{extra}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <span className={`inline-block ${className}`.trim()}>
      <SingleAvatar src={src} name={name} size={size} shape={shape} status={status} />
    </span>
  );
}
