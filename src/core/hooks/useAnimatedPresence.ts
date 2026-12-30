import { useEffect, useRef, useState } from 'react';

export type PopoverDirection = 'top' | 'bottom' | 'left' | 'right';

export const POPOVER_EXIT_MS = 140;
export const TOOLTIP_EXIT_MS = 100;
export const FADE_EXIT_MS = 150;
export const ICON_EXIT_MS = 150;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Giữ element được mount trong suốt thời gian chạy exit animation (`exitMs`)
 * để tránh unmount đột ngột khi `open` chuyển từ `true` sang `false`.
 */
export function useAnimatedPresence(open: boolean, exitMs: number) {
  const [mounted, setMounted] = useState(open);
  const mountedRef = useRef(open);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (open) {
      mountedRef.current = true;
      setMounted(true);
      return;
    }

    if (!mountedRef.current) return;

    if (exitMs <= 0 || prefersReducedMotion()) {
      mountedRef.current = false;
      setMounted(false);
      return;
    }

    timerRef.current = window.setTimeout(() => {
      mountedRef.current = false;
      setMounted(false);
      timerRef.current = null;
    }, exitMs);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [exitMs, open]);

  const rendered = open || mounted;
  const closing = !open && mounted;

  return { rendered, closing };
}

/**
 * Trả về class animation mở/đóng đồng bộ cho overlay dạng popover/dropdown.
 * Khi `closing = true`, tự động gắn `pointer-events-none` để không chặn click bên ngoài.
 */
export function getPopoverMotionClass(
  direction: PopoverDirection,
  closing: boolean,
): string {
  if (closing) {
    switch (direction) {
      case 'top':
        return 'animate-popover-out-top pointer-events-none';
      case 'left':
        return 'animate-popover-out-left pointer-events-none';
      case 'right':
        return 'animate-popover-out-right pointer-events-none';
      default:
        return 'animate-popover-out pointer-events-none';
    }
  }

  switch (direction) {
    case 'top':
      return 'animate-popover-in-top';
    case 'left':
      return 'animate-popover-in-left';
    case 'right':
      return 'animate-popover-in-right';
    default:
      return 'animate-popover-in';
  }
}
