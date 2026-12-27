import { useCallback, useEffect, useRef, useState, type WheelEvent } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  RotateCcw,
  RotateCw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { lockBodyScroll } from '@/core/utils/scroll-lock.utils';
import { Button } from '@/shared/components/Button';
import { Tooltip } from '@/shared/components/Tooltip';

export interface LightboxImage {
  src: string;
  alt?: string;
  title?: string;
  subtitle?: string;
  downloadName?: string;
}

export interface ImageLightboxProps {
  open: boolean;
  onClose: () => void;
  images: readonly LightboxImage[];
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  showThumbnails?: boolean;
  showDownload?: boolean;
  showRotate?: boolean;
  showZoom?: boolean;
  closeOnBackdrop?: boolean;
  footerMeta?: string;
}

const EXIT_MS = 160;
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.25;

export function ImageLightbox({
  open,
  onClose,
  images,
  activeIndex = 0,
  onActiveIndexChange,
  showThumbnails = true,
  showDownload = true,
  showRotate = true,
  showZoom = true,
  closeOnBackdrop = true,
  footerMeta,
}: ImageLightboxProps) {
  const { t } = useI18n();
  const [mounted, setMounted] = useState(open);
  const [closing, setClosing] = useState(false);
  const [internalIndex, setInternalIndex] = useState(activeIndex);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const mountedRef = useRef(open);
  const timerRef = useRef<number | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const currentIndex = Math.max(0, Math.min(internalIndex, Math.max(0, images.length - 1)));
  const current = images[currentIndex] ?? null;
  const hasMultiple = images.length > 1;

  useEffect(() => {
    const clamped = Math.max(0, Math.min(activeIndex, Math.max(0, images.length - 1)));
    setInternalIndex(clamped);
    setZoom(1);
    setRotation(0);
  }, [activeIndex, images.length]);

  useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (open) {
      mountedRef.current = true;
      setZoom(1);
      setRotation(0);
      setClosing(false);
      setMounted(true);
    } else if (mountedRef.current) {
      setClosing(true);
      timerRef.current = window.setTimeout(() => {
        mountedRef.current = false;
        setMounted(false);
        setClosing(false);
        timerRef.current = null;
      }, EXIT_MS);
    }
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [open]);

  const selectIndex = useCallback(
    (next: number) => {
      if (images.length === 0) return;
      const clamped = (next + images.length) % images.length;
      setInternalIndex(clamped);
      setZoom(1);
      setRotation(0);
      onActiveIndexChange?.(clamped);
    },
    [images.length, onActiveIndexChange],
  );

  const zoomIn = useCallback(() => {
    setZoom((z) => Math.min(MAX_ZOOM, Math.round((z + ZOOM_STEP) * 100) / 100));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((z) => Math.max(MIN_ZOOM, Math.round((z - ZOOM_STEP) * 100) / 100));
  }, []);

  useEffect(() => {
    if (!open) return;
    const releaseScroll = lockBodyScroll();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && !e.defaultPrevented) {
        e.preventDefault();
        e.stopPropagation();
        onCloseRef.current();
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        e.preventDefault();
        selectIndex(currentIndex - 1);
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        e.preventDefault();
        selectIndex(currentIndex + 1);
      } else if ((e.key === '+' || e.key === '=') && showZoom) {
        e.preventDefault();
        zoomIn();
      } else if (e.key === '-' && showZoom) {
        e.preventDefault();
        zoomOut();
      } else if (e.key === '0' && (showZoom || showRotate)) {
        e.preventDefault();
        setZoom(1);
        setRotation(0);
      } else if ((e.key === 'r' || e.key === 'R') && showRotate) {
        e.preventDefault();
        setRotation((deg) => deg + 90);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      releaseScroll();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, hasMultiple, open, selectIndex, showRotate, showZoom, zoomIn, zoomOut]);

  function handleWheel(e: WheelEvent<HTMLDivElement>) {
    if (!showZoom) return;
    e.preventDefault();
    if (e.deltaY < 0) zoomIn();
    else zoomOut();
  }

  function handleDownload() {
    if (!current?.src) return;
    const link = document.createElement('a');
    link.href = current.src;
    link.download = current.downloadName || current.title || 'image';
    link.target = '_blank';
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  if (!mounted || !current) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title || t('lightbox.preview_title')}
      className={`fixed inset-0 z-[90] flex flex-col bg-slate-950/90 backdrop-blur-md select-none ${
        closing ? 'pointer-events-none animate-modal-backdrop-out' : 'animate-modal-backdrop-in'
      }`}
    >
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-white sm:px-6">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-extrabold sm:text-base">
            {current.title || t('lightbox.preview_title')}
          </h3>
          {(current.subtitle || hasMultiple) && (
            <p className="truncate text-xs font-medium text-white/65">
              {hasMultiple ? `${currentIndex + 1} / ${images.length}` : ''}
              {hasMultiple && current.subtitle ? ' · ' : ''}
              {current.subtitle ?? ''}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {showZoom && (
            <>
              <Tooltip content={t('lightbox.zoom_out')}>
                <button
                  type="button"
                  onClick={zoomOut}
                  aria-label={t('lightbox.zoom_out')}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white"
                >
                  <ZoomOut className="h-4 w-4" strokeWidth={2} />
                </button>
              </Tooltip>
              <span className="min-w-11 text-center font-mono text-xs font-bold tabular-nums text-white/85">
                {Math.round(zoom * 100)}%
              </span>
              <Tooltip content={t('lightbox.zoom_in')}>
                <button
                  type="button"
                  onClick={zoomIn}
                  aria-label={t('lightbox.zoom_in')}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white"
                >
                  <ZoomIn className="h-4 w-4" strokeWidth={2} />
                </button>
              </Tooltip>
            </>
          )}

          {showRotate && (
            <>
              <Tooltip content={t('lightbox.rotate_left')}>
                <button
                  type="button"
                  onClick={() => setRotation((d) => d - 90)}
                  aria-label={t('lightbox.rotate_left')}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" strokeWidth={2} />
                </button>
              </Tooltip>
              <Tooltip content={t('lightbox.rotate_right')}>
                <button
                  type="button"
                  onClick={() => setRotation((d) => d + 90)}
                  aria-label={t('lightbox.rotate_right')}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white"
                >
                  <RotateCw className="h-4 w-4" strokeWidth={2} />
                </button>
              </Tooltip>
            </>
          )}

          {showDownload && (
            <Tooltip content={t('common.download')}>
              <button
                type="button"
                onClick={handleDownload}
                aria-label={t('common.download')}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white"
              >
                <Download className="h-4 w-4" strokeWidth={2} />
              </button>
            </Tooltip>
          )}

          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            aria-label={t('common.close')}
            className="text-white/85 hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" strokeWidth={2.2} />
          </Button>
        </div>
      </div>

      <div
        onWheel={handleWheel}
        onClick={closeOnBackdrop ? onClose : undefined}
        className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-4 sm:p-8"
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              selectIndex(currentIndex - 1);
            }}
            aria-label={t('common.previous')}
            className="absolute left-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-[background-color,transform,scale] duration-150 hover:bg-white/20 active:scale-95 sm:left-5"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2.2} />
          </button>
        )}

        <img
          src={current.src}
          alt={current.alt ?? current.title ?? 'Preview'}
          onClick={(e) => e.stopPropagation()}
          style={{ transform: `scale(${zoom}) rotate(${rotation}deg)` }}
          className="max-h-full max-w-full rounded-xl object-contain shadow-2xl transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              selectIndex(currentIndex + 1);
            }}
            aria-label={t('common.next')}
            className="absolute right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-[background-color,transform,scale] duration-150 hover:bg-white/20 active:scale-95 sm:right-5"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2.2} />
          </button>
        )}
      </div>

      {(footerMeta || (showThumbnails && hasMultiple)) && (
        <div className="shrink-0 space-y-2.5 border-t border-white/10 px-4 py-3 sm:px-6">
          {showThumbnails && hasMultiple && (
            <div className="no-scrollbar flex items-center justify-center gap-2 overflow-x-auto py-0.5">
              {images.map((img, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={`${img.src}-${idx}`}
                    type="button"
                    onClick={() => selectIndex(idx)}
                    aria-label={`${idx + 1}`}
                    className={`h-12 w-12 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-[transform,scale,opacity] duration-150 ${
                      active
                        ? 'scale-105 border-primary opacity-100'
                        : 'border-transparent opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt ?? img.title ?? `Thumb ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
          {footerMeta && (
            <p className="text-center text-xs font-medium text-white/60">{footerMeta}</p>
          )}
        </div>
      )}
    </div>,
    document.body,
  );
}
