import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AlertTriangle, Check, ExternalLink, Info, Loader2, X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { shortAddress } from '@/core/utils/blockchain.utils';

export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'pending';

export interface ToastOptions {

  txHash?: string;

  explorerUrl?: string;

  explorerLabel?: string;

  persistent?: boolean;
}

interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
  duration: number;
  closing?: boolean;
  txHash?: string;
  explorerUrl?: string;
  explorerLabel?: string;
  persistent?: boolean;
  updateSeq?: number;
}

interface ToastTimerState {
  remainingMs: number;
  startedAt: number;
  paused: boolean;
  dismissTimer: number | null;
  exitTimer: number | null;
}

interface ToastContextValue {
  showToast: (
    message: string,
    type?: ToastType,
    durationMs?: number,
    options?: ToastOptions,
  ) => number;
  updateToast: (
    id: number,
    updates: Partial<Pick<ToastItem, 'message' | 'type' | 'duration'>> & ToastOptions,
  ) => void;
  dismissToast: (id: number) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const TOAST_EXIT_DURATION_MS = 180;
let nextToastId = 1;

const TOAST_BG_CLASS: Record<ToastType, string> = {
  success: 'bg-emerald-500',
  error: 'bg-rose-500',
  warning: 'bg-amber-500',
  info: 'bg-sky-500',
  pending: 'bg-primary',
};

const DEFAULT_DURATION_MS: Record<ToastType, number> = {
  success: 4000,
  warning: 4500,
  info: 4000,
  error: 5000,
  pending: 5000,
};

function ToastIcon({ type }: { type: ToastType }) {
  switch (type) {
    case 'error':
      return <X className="h-3.5 w-3.5" strokeWidth={2.5} />;
    case 'warning':
      return <AlertTriangle className="h-3.5 w-3.5" strokeWidth={2.5} />;
    case 'info':
      return <Info className="h-3.5 w-3.5" strokeWidth={2.5} />;
    case 'pending':
      return <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2.5} />;
    default:
      return <Check className="h-3.5 w-3.5" strokeWidth={2.5} />;
  }
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastsRef = useRef<ToastItem[]>([]);
  const timersRef = useRef<Map<number, ToastTimerState>>(new Map());

  toastsRef.current = toasts;

  const clearTimerState = useCallback((id: number) => {
    const state = timersRef.current.get(id);
    if (!state) return;
    if (state.dismissTimer !== null) {
      window.clearTimeout(state.dismissTimer);
    }
    if (state.exitTimer !== null) {
      window.clearTimeout(state.exitTimer);
    }
    timersRef.current.delete(id);
  }, []);

  const dismissToast = useCallback((id: number) => {
    const target = toastsRef.current.find((item) => item.id === id);
    if (!target || target.closing) return;

    const closingList = toastsRef.current.map((item) =>
      item.id === id ? { ...item, closing: true } : item,
    );
    toastsRef.current = closingList;
    setToasts(closingList);

    const existing = timersRef.current.get(id);
    if (existing?.dismissTimer !== null && existing?.dismissTimer !== undefined) {
      window.clearTimeout(existing.dismissTimer);
      existing.dismissTimer = null;
    }

    const exitTimer = window.setTimeout(() => {
      const nextList = toastsRef.current.filter((item) => item.id !== id);
      toastsRef.current = nextList;
      setToasts(nextList);
      timersRef.current.delete(id);
    }, TOAST_EXIT_DURATION_MS);

    if (existing) {
      existing.exitTimer = exitTimer;
    } else {
      timersRef.current.set(id, {
        remainingMs: 0,
        startedAt: Date.now(),
        paused: false,
        dismissTimer: null,
        exitTimer,
      });
    }
  }, []);

  const scheduleDismiss = useCallback(
    (id: number, state: ToastTimerState) => {
      if (state.dismissTimer !== null) {
        window.clearTimeout(state.dismissTimer);
      }
      state.startedAt = Date.now();
      state.dismissTimer = window.setTimeout(() => {
        dismissToast(id);
      }, state.remainingMs);
    },
    [dismissToast],
  );

  const pauseToast = useCallback((id: number) => {
    const state = timersRef.current.get(id);
    if (!state || state.paused || state.exitTimer !== null) return;
    if (state.dismissTimer !== null) {
      window.clearTimeout(state.dismissTimer);
      state.dismissTimer = null;
    }
    const elapsed = Date.now() - state.startedAt;
    state.remainingMs = Math.max(0, state.remainingMs - elapsed);
    state.paused = true;
  }, []);

  const resumeToast = useCallback(
    (id: number) => {
      const state = timersRef.current.get(id);
      if (!state || !state.paused || state.exitTimer !== null) return;
      state.paused = false;
      scheduleDismiss(id, state);
    },
    [scheduleDismiss],
  );

  const showToast = useCallback(
    (
      message: string,
      type: ToastType = 'success',
      durationMs?: number,
      options?: ToastOptions,
    ): number => {
      const persistent = options?.persistent ?? false;
      const duration = persistent
        ? 0
        : durationMs && durationMs > 0
          ? durationMs
          : DEFAULT_DURATION_MS[type];
      const id = nextToastId++;

      const prev = toastsRef.current;
      const overflow = prev.length >= 5 ? prev.slice(0, prev.length - 4) : [];
      overflow.forEach((old) => clearTimerState(old.id));
      const nextList: ToastItem[] = [
        ...prev.slice(-4),
        {
          id,
          message,
          type,
          duration,
          closing: false,
          persistent,
          txHash: options?.txHash,
          explorerUrl: options?.explorerUrl,
          explorerLabel: options?.explorerLabel,
        },
      ];
      toastsRef.current = nextList;
      setToasts(nextList);

      if (!persistent && duration > 0) {
        const timerState: ToastTimerState = {
          remainingMs: duration,
          startedAt: Date.now(),
          paused: false,
          dismissTimer: null,
          exitTimer: null,
        };
        timersRef.current.set(id, timerState);
        scheduleDismiss(id, timerState);
      }

      return id;
    },
    [clearTimerState, scheduleDismiss],
  );

  const updateToast = useCallback(
    (
      id: number,
      updates: Partial<Pick<ToastItem, 'message' | 'type' | 'duration'>> & ToastOptions,
    ) => {
      const existing = toastsRef.current.find((item) => item.id === id && !item.closing);

      if (!existing) {
        if (updates.message) {
          showToast(updates.message, updates.type ?? 'info', updates.duration, {
            txHash: updates.txHash,
            explorerUrl: updates.explorerUrl,
            explorerLabel: updates.explorerLabel,
            persistent: updates.persistent,
          });
        }
        return;
      }

      const nextType = updates.type ?? existing.type;
      const nextPersistent = updates.persistent ?? false;
      const nextDuration = nextPersistent
        ? 0
        : updates.duration && updates.duration > 0
          ? updates.duration
          : DEFAULT_DURATION_MS[nextType];

      const nextList = toastsRef.current.map((item) =>
        item.id === id
          ? {
              ...item,
              message: updates.message ?? item.message,
              type: nextType,
              duration: nextDuration,
              persistent: nextPersistent,
              txHash: updates.txHash ?? item.txHash,
              explorerUrl: updates.explorerUrl ?? item.explorerUrl,
              explorerLabel: updates.explorerLabel ?? item.explorerLabel,
              updateSeq: (item.updateSeq ?? 0) + 1,
            }
          : item,
      );
      toastsRef.current = nextList;
      setToasts(nextList);

      clearTimerState(id);
      if (!nextPersistent && nextDuration > 0) {
        const timerState: ToastTimerState = {
          remainingMs: nextDuration,
          startedAt: Date.now(),
          paused: false,
          dismissTimer: null,
          exitTimer: null,
        };
        timersRef.current.set(id, timerState);
        scheduleDismiss(id, timerState);
      }
    },
    [clearTimerState, scheduleDismiss, showToast],
  );

  useEffect(() => {
    return () => {
      timersRef.current.forEach((state) => {
        if (state.dismissTimer !== null) window.clearTimeout(state.dismissTimer);
        if (state.exitTimer !== null) window.clearTimeout(state.exitTimer);
      });
      timersRef.current.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, updateToast, dismissToast }}>
      {children}

      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-5 left-1/2 z-[9999] flex w-full max-w-sm -translate-x-1/2 flex-col gap-3 px-4 sm:right-5 sm:left-auto sm:translate-x-0 sm:px-0"
      >
        {toasts.map((toast) => {
          const accentBg = TOAST_BG_CLASS[toast.type];
          return (
            <div
              key={toast.id}
              role="status"
              onMouseEnter={() => pauseToast(toast.id)}
              onMouseLeave={() => resumeToast(toast.id)}
              className={`glass-popover group relative flex min-h-[52px] w-full items-start gap-3 overflow-hidden rounded-xl border border-slate-200/80 px-4 py-3 text-slate-800 transform-gpu transition-[transform,scale,opacity,box-shadow,background-color] duration-200 dark:border-slate-800/80 dark:text-slate-100 ${
                toast.closing
                  ? 'toast-animate-out pointer-events-none'
                  : 'toast-animate pointer-events-auto'
              }`}
            >
              <div
                className={`animate-icon-pop-in mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white shadow-md ${accentBg}`}
              >
                <ToastIcon type={toast.type} />
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-1 py-0.5">
                <p className="break-words text-xs font-bold leading-snug tracking-tight text-slate-800 sm:text-sm dark:text-slate-200">
                  {toast.message}
                </p>

                {(toast.explorerUrl || toast.txHash) && (
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold">
                    {toast.txHash && (
                      <span className="font-mono text-slate-500 dark:text-slate-400">
                        {shortAddress(toast.txHash, 6, 4)}
                      </span>
                    )}
                    {toast.explorerUrl && (
                      <a
                        href={toast.explorerUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                      >
                        {toast.explorerLabel || t('tx.view_explorer', { explorer: 'BscScan' })}
                        <ExternalLink className="h-3 w-3 shrink-0" strokeWidth={2} />
                      </a>
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="btn-close-sm ml-auto shrink-0"
                aria-label={t('common.close')}
              >
                <X className="h-3.5 w-3.5" strokeWidth={2.5} />
              </button>

              {!toast.persistent && toast.duration > 0 && (
                <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-[3px] overflow-hidden rounded-b-xl bg-transparent">
                  <div
                    key={`${toast.id}-${toast.type}-${toast.duration}-${toast.updateSeq ?? 0}`}
                    className={`h-full w-full origin-left transform-gpu rounded-r-full animate-[toastProgress_linear_forwards] group-hover:[animation-play-state:paused] ${accentBg}`}
                    style={{
                      animationDuration: `${toast.duration}ms`,
                      animationPlayState: toast.closing ? 'paused' : undefined,
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return ctx;
}
