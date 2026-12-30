import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import {
  TOOLTIP_EXIT_MS,
  useAnimatedPresence,
} from '@/core/hooks/useAnimatedPresence';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  content: ReactNode;
  placement?: TooltipPlacement;
  delayMs?: number;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

export function Tooltip({
  content,
  placement = 'top',
  delayMs = 220,
  disabled = false,
  className = '',
  children,
}: TooltipProps) {
  const triggerRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const openTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const [visible, setVisible] = useState(false);
  const { rendered, closing } = useAnimatedPresence(visible, TOOLTIP_EXIT_MS);
  const lastContentRef = useRef<ReactNode>(content);
  if (visible && content) {
    lastContentRef.current = content;
  }
  const displayContent = closing ? (content || lastContentRef.current) : content;
  const [style, setStyle] = useState<CSSProperties>({
    position: 'fixed',
    zIndex: 95,
    opacity: 0,
    transform: 'scale(0.95)',
  });

  function clearOpenTimer() {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
  }

  function show(immediate = false) {
    if (disabled || !content) return;
    clearOpenTimer();
    if (immediate || delayMs <= 0) {
      setVisible(true);
      return;
    }
    openTimerRef.current = window.setTimeout(() => {
      openTimerRef.current = null;
      setVisible(true);
    }, delayMs);
  }

  function hide() {
    clearOpenTimer();
    setVisible(false);
  }

  useEffect(() => {
    if (disabled || !content) {
      clearOpenTimer();
      setVisible(false);
    }
  }, [content, disabled]);

  useEffect(() => {
    return () => {
      clearOpenTimer();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  useLayoutEffect(() => {
    if (!visible || !triggerRef.current || !tipRef.current) return;
    const hostRect = triggerRef.current.getBoundingClientRect();
    const tipWidth = tipRef.current.offsetWidth;
    const tipHeight = tipRef.current.offsetHeight;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const gap = 6;
    const margin = 8;

    let eff = placement;
    if (eff === 'top' && hostRect.top - tipHeight - gap < margin && hostRect.bottom + tipHeight + gap <= vh - margin) {
      eff = 'bottom';
    } else if (eff === 'bottom' && hostRect.bottom + tipHeight + gap > vh - margin && hostRect.top - tipHeight - gap >= margin) {
      eff = 'top';
    } else if (eff === 'left' && hostRect.left - tipWidth - gap < margin && hostRect.right + tipWidth + gap <= vw - margin) {
      eff = 'right';
    } else if (eff === 'right' && hostRect.right + tipWidth + gap > vw - margin && hostRect.left - tipWidth - gap >= margin) {
      eff = 'left';
    }

    let top = 0;
    let left = 0;
    let transformOrigin = 'bottom center';

    switch (eff) {
      case 'bottom':
        top = hostRect.bottom + gap;
        left = hostRect.left + (hostRect.width - tipWidth) / 2;
        transformOrigin = 'top center';
        break;
      case 'left':
        top = hostRect.top + (hostRect.height - tipHeight) / 2;
        left = hostRect.left - tipWidth - gap;
        transformOrigin = 'right center';
        break;
      case 'right':
        top = hostRect.top + (hostRect.height - tipHeight) / 2;
        left = hostRect.right + gap;
        transformOrigin = 'left center';
        break;
      default:
        top = hostRect.top - tipHeight - gap;
        left = hostRect.left + (hostRect.width - tipWidth) / 2;
        transformOrigin = 'bottom center';
        break;
    }

    setStyle({
      position: 'fixed',
      zIndex: 95,
      top: `${Math.max(margin, Math.min(top, vh - tipHeight - margin))}px`,
      left: `${Math.max(margin, Math.min(left, vw - tipWidth - margin))}px`,
      transformOrigin,
      opacity: 0,
      transform: 'scale(0.95)',
    });

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }
    let innerRafId: number | null = null;
    rafRef.current = window.requestAnimationFrame(() => {
      innerRafId = window.requestAnimationFrame(() => {
        rafRef.current = null;
        setStyle((prev) => ({
          ...prev,
          opacity: 1,
          transform: 'scale(1)',
        }));
      });
    });

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (innerRafId !== null) {
        window.cancelAnimationFrame(innerRafId);
      }
    };
  }, [visible, placement]);

  useEffect(() => {
    if (!visible) return;
    const close = () => setVisible(false);
    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    return () => {
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
    };
  }, [visible]);

  return (
    <span
      ref={triggerRef}
      onMouseEnter={() => show(false)}
      onMouseLeave={hide}
      onFocus={() => show(true)}
      onBlur={hide}
      onClick={hide}
      className={`inline-flex ${className}`.trim()}
    >
      {children}
      {rendered &&
        displayContent &&
        createPortal(
          <div
            ref={tipRef}
            role="tooltip"
            aria-hidden={closing || undefined}
            data-state={closing ? 'closing' : 'open'}
            style={closing ? { ...style, opacity: 0, transform: 'scale(0.95)' } : style}
            className="pointer-events-none flex items-center gap-1 rounded-lg border border-slate-800/80 bg-slate-950/95 px-2.5 py-1.5 text-[11px] font-bold whitespace-nowrap text-slate-100 shadow-lg shadow-black/25 select-none transition-[opacity,transform] duration-100 ease-out dark:border-slate-700/50 dark:bg-slate-900 dark:text-slate-200"
          >
            {displayContent}
          </div>,
          document.body,
        )}
    </span>
  );
}
