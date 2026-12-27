import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { Badge } from '@/shared/components/Badge';
import { Button } from '@/shared/components/Button';

export interface CarouselSlide {
  id?: string | number;
  title: string;
  subtitle?: string;
  badge?: string;
  image?: string;
  gradient?: string;
  actionLabel?: string;
}

export interface CarouselProps {
  slides: readonly CarouselSlide[];
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  onSlideAction?: (slide: CarouselSlide) => void;
  loop?: boolean;
  autoplay?: boolean;
  intervalMs?: number;
  pauseOnHover?: boolean;
  showArrows?: boolean;
  arrowsOnHover?: boolean;
  showDots?: boolean;
  heightClass?: string;
  className?: string;
}

export function Carousel({
  slides,
  activeIndex,
  onActiveIndexChange,
  onSlideAction,
  loop = true,
  autoplay = false,
  intervalMs = 4500,
  pauseOnHover = true,
  showArrows = true,
  arrowsOnHover = true,
  showDots = true,
  heightClass = 'min-h-[240px] sm:h-64',
  className = '',
}: CarouselProps) {
  const { t } = useI18n();
  const [internalIndex, setInternalIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const dragStartXRef = useRef<number | null>(null);

  const count = slides.length;
  const current = count === 0 ? 0 : Math.max(0, Math.min(activeIndex ?? internalIndex, count - 1));

  const goTo = useCallback(
    (index: number) => {
      if (count === 0) return;
      const clamped = Math.max(0, Math.min(index, count - 1));
      if (activeIndex === undefined) setInternalIndex(clamped);
      onActiveIndexChange?.(clamped);
    },
    [activeIndex, count, onActiveIndexChange],
  );

  const prev = useCallback(() => {
    if (count <= 1) return;
    if (current === 0) {
      if (loop) goTo(count - 1);
      return;
    }
    goTo(current - 1);
  }, [count, current, goTo, loop]);

  const next = useCallback(() => {
    if (count <= 1) return;
    if (current >= count - 1) {
      if (loop) goTo(0);
      return;
    }
    goTo(current + 1);
  }, [count, current, goTo, loop]);

  useEffect(() => {
    if (!autoplay || count <= 1 || (pauseOnHover && hovered)) return;
    const safeMs = Math.max(1500, intervalMs);
    const id = window.setInterval(next, safeMs);
    return () => window.clearInterval(id);
  }, [autoplay, count, hovered, intervalMs, next, pauseOnHover]);

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    dragStartXRef.current = e.clientX;
  }

  function handlePointerUp(e: PointerEvent<HTMLDivElement>) {
    if (dragStartXRef.current === null) return;
    const delta = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) next();
      else prev();
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  }

  if (count === 0) return null;

  const canPrev = loop || current > 0;
  const canNext = loop || current < count - 1;

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        dragStartXRef.current = null;
      }}
      className={`group relative w-full overflow-hidden rounded-xl border border-slate-200/60 bg-slate-900 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:border-slate-800/60 ${className}`.trim()}
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        style={{ transform: `translateX(-${current * 100}%)` }}
        className={`flex touch-pan-y transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${heightClass}`}
      >
        {slides.map((slide, idx) => (
          <div
            key={slide.id ?? idx}
            style={
              !slide.image
                ? {
                    background:
                      slide.gradient ??
                      'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
                  }
                : undefined
            }
            className="relative flex w-full shrink-0 flex-col justify-end px-12 pt-6 pb-10 text-white select-none sm:px-16 sm:pt-8 sm:pb-11"
          >
            {slide.image && (
              <>
                <img
                  src={slide.image}
                  alt={slide.title}
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
              </>
            )}

            <div className="relative z-10 max-w-xl space-y-2">
              {slide.badge && (
                <Badge variant="neutral" size="sm" className="border-white/20 bg-white/15 text-white">
                  {slide.badge}
                </Badge>
              )}
              <h3 className="text-xl font-black tracking-tight sm:text-2xl">
                {slide.title}
              </h3>
              {slide.subtitle && (
                <p className="text-xs leading-relaxed font-medium text-white/85 sm:text-sm">
                  {slide.subtitle}
                </p>
              )}
              {slide.actionLabel && (
                <div className="pt-1.5">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onSlideAction?.(slide)}
                    className="border-white/25 bg-white/15 text-white hover:bg-white/25"
                  >
                    {slide.actionLabel}
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {showArrows && count > 1 && (
        <>
          <button
            type="button"
            disabled={!canPrev}
            onClick={prev}
            aria-label={t('common.previous')}
            className={`absolute top-1/2 left-3 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-xs transition-[opacity,background-color,transform,scale] duration-200 hover:bg-black/55 active:scale-95 disabled:pointer-events-none ${
              arrowsOnHover
                ? 'pointer-events-none opacity-0 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 disabled:group-hover:opacity-30'
                : 'disabled:opacity-30'
            }`}
          >
            <ChevronLeft className="h-4.5 w-4.5" strokeWidth={2.2} />
          </button>
          <button
            type="button"
            disabled={!canNext}
            onClick={next}
            aria-label={t('common.next')}
            className={`absolute top-1/2 right-3 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-xs transition-[opacity,background-color,transform,scale] duration-200 hover:bg-black/55 active:scale-95 disabled:pointer-events-none ${
              arrowsOnHover
                ? 'pointer-events-none opacity-0 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 disabled:group-hover:opacity-30'
                : 'disabled:opacity-30'
            }`}
          >
            <ChevronRight className="h-4.5 w-4.5" strokeWidth={2.2} />
          </button>
        </>
      )}

      {showDots && count > 1 && (
        <div className="absolute right-0 bottom-3 left-0 z-20 flex items-center justify-center gap-1.5">
          {slides.map((_, idx) => {
            const active = idx === current;
            return (
              <button
                key={idx}
                type="button"
                aria-label={`${idx + 1}`}
                aria-current={active ? 'true' : undefined}
                onClick={() => goTo(idx)}
                className={`h-2 cursor-pointer rounded-full transition-[width,background-color,opacity] duration-200 ${
                  active ? 'w-6 bg-white' : 'w-2 bg-white/45 hover:bg-white/75'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
