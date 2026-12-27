import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { useI18n } from '@/core/contexts/i18n.context';

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export interface ScrollRevealProps {
  children: ReactNode;
  delayMs?: number;
  yOffset?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  delayMs = 0,
  yOffset = 18,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(() => prefersReducedMotion());
  const [settled, setSettled] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      setSettled(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  useEffect(() => {
    if (!visible || settled) return;
    const timer = window.setTimeout(() => setSettled(true), 560 + Math.max(0, delayMs));
    return () => window.clearTimeout(timer);
  }, [delayMs, settled, visible]);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: settled
          ? undefined
          : visible
            ? 'translate3d(0, 0, 0)'
            : `translate3d(0, ${yOffset}px, 0)`,
        transitionDelay: visible && !settled && delayMs > 0 ? `${delayMs}ms` : '0ms',
      }}
      className={`transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        settled ? '' : 'will-change-[transform,opacity]'
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}

export interface CountUpNumberProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export function CountUpNumber({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  durationMs = 900,
  className = '',
}: CountUpNumberProps) {
  const { lang } = useI18n();
  const ref = useRef<HTMLSpanElement | null>(null);
  const [started, setStarted] = useState<boolean>(() => prefersReducedMotion());
  const [displayValue, setDisplayValue] = useState<number>(() =>
    prefersReducedMotion() ? target : 0,
  );
  const currentValueRef = useRef(displayValue);
  currentValueRef.current = displayValue;

  useEffect(() => {
    if (started) return;
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    if (prefersReducedMotion() || durationMs <= 0) {
      setDisplayValue(target);
      return;
    }

    let rafId = 0;
    const startVal = currentValueRef.current;
    const diff = target - startVal;
    const startTime = performance.now();

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(startVal + diff * eased);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        setDisplayValue(target);
      }
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, [started, target, durationMs]);

  const formatted = new Intl.NumberFormat(lang === 'vi' ? 'vi-VN' : 'en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(displayValue);

  return (
    <span ref={ref} className={`tabular-nums ${className}`.trim()}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function useScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    let lastValue = -1;

    const measure = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      const start = viewportH * 0.85;
      const end = viewportH * 0.35;
      const total = Math.max(rect.height + (start - end), 1);
      const current = start - rect.top;
      const clamped = Math.min(1, Math.max(0, current / total));
      if (Math.abs(clamped - lastValue) >= 0.002) {
        lastValue = clamped;
        setProgress(clamped);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref]);

  return progress;
}
