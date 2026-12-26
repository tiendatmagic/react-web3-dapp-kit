import {
  useEffect,
  useRef,
  type MouseEvent,
  type ReactNode,
  type TouchEvent,
} from 'react';

export interface RippleProps {
  color?: string;
  centered?: boolean;
  disabled?: boolean;
  unbounded?: boolean;
  radius?: number;
  duration?: number;
  opacity?: number;
  className?: string;
  children: ReactNode;
}

export function Ripple({
  color,
  centered = false,
  disabled = false,
  unbounded = false,
  radius = 0,
  duration = 600,
  opacity = 0.35,
  className = '',
  children,
}: RippleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastTouchRef = useRef(0);
  const timersRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, []);

  function spawnRipple(clientX: number, clientY: number) {
    if (disabled) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = centered ? rect.width / 2 : clientX - rect.left;
    const y = centered ? rect.height / 2 : clientY - rect.top;

    let size = 0;
    if (radius > 0) {
      size = radius * 2;
    } else if (unbounded) {
      size = Math.hypot(rect.width, rect.height);
    } else {
      const maxX = Math.max(x, rect.width - x);
      const maxY = Math.max(y, rect.height - y);
      size = Math.hypot(maxX, maxY) * 2;
    }

    const ripple = document.createElement('span');
    ripple.className = 'app-ripple-element';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${x - size / 2}px`;
    ripple.style.top = `${y - size / 2}px`;
    ripple.style.setProperty('--ripple-opacity', String(opacity));
    ripple.style.setProperty('--ripple-duration', `${duration}ms`);
    if (color) {
      ripple.style.backgroundColor = color;
    }

    container.appendChild(ripple);

    const timerId = window.setTimeout(() => {
      ripple.remove();
      timersRef.current.delete(timerId);
    }, duration + 80);
    timersRef.current.add(timerId);
  }

  function handleMouseDown(e: MouseEvent<HTMLDivElement>) {
    if (e.button !== 0 || Date.now() - lastTouchRef.current < 800) return;
    spawnRipple(e.clientX, e.clientY);
  }

  function handleTouchStart(e: TouchEvent<HTMLDivElement>) {
    lastTouchRef.current = Date.now();
    const touch = e.touches[0];
    if (!touch) return;
    spawnRipple(touch.clientX, touch.clientY);
  }

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      className={`relative inline-flex ${unbounded ? 'overflow-visible' : 'overflow-hidden'} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
