import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
} from 'react';
import { Minus } from 'lucide-react';

export type OtpInputType = 'numeric' | 'alphanumeric' | 'any';
export type OtpInputSize = 'sm' | 'md' | 'lg';

export interface InputOtpProps {
  value: string;
  onChange: (value: string) => void;
  onComplete?: (value: string) => void;
  length?: number;
  groupSize?: number;
  showSeparator?: boolean;
  type?: OtpInputType;
  mask?: boolean;
  uppercase?: boolean;
  size?: OtpInputSize;
  invalid?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  label?: string;
  error?: string;
  className?: string;
}

const SIZE_CLASSES: Record<OtpInputSize, string> = {
  sm: 'h-9 w-8 text-sm rounded-lg',
  md: 'h-11 w-10 text-base rounded-xl',
  lg: 'h-13 w-12 text-lg rounded-xl',
};

const CARET_CLASSES: Record<OtpInputSize, string> = {
  sm: 'h-3.5 w-0.5 sm:h-4',
  md: 'h-4 w-0.5 sm:h-5',
  lg: 'h-5 w-0.5 sm:h-6',
};

function sanitizeString(raw: string, type: OtpInputType, uppercase: boolean, maxLen: number): string {
  let out = '';
  for (const ch of raw) {
    if (out.length >= maxLen) break;
    if (type === 'numeric' && !/^\d$/.test(ch)) continue;
    if (type === 'alphanumeric' && !/^[a-zA-Z0-9]$/.test(ch)) continue;
    out += uppercase ? ch.toUpperCase() : ch;
  }
  return out;
}

export function InputOtp({
  value,
  onChange,
  onComplete,
  length = 6,
  groupSize = 3,
  showSeparator = true,
  type = 'numeric',
  mask = false,
  uppercase = false,
  size = 'md',
  invalid = false,
  disabled = false,
  readOnly = false,
  label,
  error,
  className = '',
}: InputOtpProps) {
  const safeLength = Math.max(1, Math.floor(length));
  const inputRef = useRef<HTMLInputElement>(null);
  const shakeTimerRef = useRef<number | null>(null);
  const waveTimerRef = useRef<number | null>(null);
  const prevInvalidRef = useRef<boolean>(invalid || Boolean(error));
  const prevCompleteRef = useRef<boolean>(value.length >= safeLength);
  const charVersionsRef = useRef<number[]>(Array.from({ length: safeLength }, () => 0));
  const charDelaysRef = useRef<number[]>(Array.from({ length: safeLength }, () => 0));
  const prevValueRef = useRef<string>(value);

  const [isFocused, setIsFocused] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [isWave, setIsWave] = useState(false);
  const [, bump] = useState(0);

  const hasError = invalid || Boolean(error);
  const chars = Array.from({ length: safeLength }, (_, i) => value[i] ?? '');
  const activeIndex = Math.min(value.length, safeLength - 1);

  function triggerShake() {
    if (shakeTimerRef.current !== null) {
      window.clearTimeout(shakeTimerRef.current);
    }
    setIsShaking(false);
    window.requestAnimationFrame(() => {
      setIsShaking(true);
      shakeTimerRef.current = window.setTimeout(() => {
        setIsShaking(false);
        shakeTimerRef.current = null;
      }, 420);
    });
  }

  function triggerWave() {
    if (waveTimerRef.current !== null) {
      window.clearTimeout(waveTimerRef.current);
    }
    setIsWave(false);
    window.requestAnimationFrame(() => {
      setIsWave(true);
      waveTimerRef.current = window.setTimeout(() => {
        setIsWave(false);
        waveTimerRef.current = null;
      }, 950);
    });
  }

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current !== null) window.clearTimeout(shakeTimerRef.current);
      if (waveTimerRef.current !== null) window.clearTimeout(waveTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (hasError && !prevInvalidRef.current) {
      triggerShake();
    }
    prevInvalidRef.current = hasError;
  }, [hasError]);

  useEffect(() => {
    const prev = prevValueRef.current;
    let changed = false;
    let stagger = 0;
    for (let i = 0; i < safeLength; i++) {
      const nextCh = value[i] ?? '';
      const prevCh = prev[i] ?? '';
      if (nextCh && nextCh !== prevCh) {
        charVersionsRef.current[i] = (charVersionsRef.current[i] ?? 0) + 1;
        charDelaysRef.current[i] = stagger * 40;
        stagger++;
        changed = true;
      }
    }
    prevValueRef.current = value;

    const nowComplete = value.length >= safeLength;
    if (nowComplete && !prevCompleteRef.current && !hasError) {
      triggerWave();
    }
    prevCompleteRef.current = nowComplete;
    if (changed) bump((n) => n + 1);
  }, [value, safeLength, hasError]);

  function commitValue(nextRaw: string) {
    const sanitized = sanitizeString(nextRaw, type, uppercase, safeLength);
    if (nextRaw.length > value.length && sanitized.length === value.length) {
      triggerShake();
      return;
    }
    if (sanitized !== value) {
      onChange(sanitized);
      if (sanitized.length === safeLength) {
        onComplete?.(sanitized);
      }
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (disabled || readOnly) return;
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (type === 'numeric' && !/^\d$/.test(e.key)) {
        e.preventDefault();
        triggerShake();
      } else if (type === 'alphanumeric' && !/^[a-zA-Z0-9]$/.test(e.key)) {
        e.preventDefault();
        triggerShake();
      }
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    if (disabled || readOnly) return;
    e.preventDefault();
    const pasted = e.clipboardData.getData('text');
    if (!pasted) return;
    const sanitized = sanitizeString(pasted, type, uppercase, safeLength);
    if (!sanitized) {
      triggerShake();
      return;
    }
    commitValue(sanitized);
  }

  return (
    <div className={`space-y-2 ${className}`.trim()}>
      {label && <span className="form-label">{label}</span>}

      <div
        role="group"
        aria-label={label || 'One-time password'}
        className="no-scrollbar relative -mx-1 -my-3 inline-flex max-w-full items-center overflow-x-auto px-1 py-3 select-none"
      >
        <div className="relative inline-flex max-w-full shrink-0 items-center">
          <input
            ref={inputRef}
            type="text"
            inputMode={type === 'numeric' ? 'numeric' : 'text'}
            autoComplete="one-time-code"
            maxLength={safeLength}
            value={value}
            disabled={disabled}
            readOnly={readOnly}
            aria-label={label || 'One-time password'}
            aria-invalid={hasError}
            onChange={(e) => commitValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={`absolute inset-0 z-20 h-full w-full border-0 bg-transparent text-transparent caret-transparent opacity-0 outline-none select-none ${
              disabled
                ? 'pointer-events-none cursor-not-allowed'
                : readOnly
                  ? 'cursor-default'
                  : 'cursor-text'
            }`}
          />

          <div
            aria-hidden="true"
            className={`pointer-events-none flex max-w-full shrink-0 items-center gap-2 ${
              isShaking ? 'otp-shake' : ''
            }`}
          >
            {chars.map((char, idx) => {
              const needsSep =
                showSeparator && groupSize > 0 && idx > 0 && idx % groupSize === 0;
              const isSlotActive = isFocused && !disabled && !readOnly && idx === activeIndex;
              const showEmptyCaret = isSlotActive && !char;
              const displayChar = char ? (mask ? '•' : char) : '';
              const charVersion = charVersionsRef.current[idx] ?? 0;
              const charDelay = charDelaysRef.current[idx] ?? 0;

              return (
                <div key={idx} className="flex shrink-0 items-center gap-2">
                  {needsSep && (
                    <span className="flex items-center justify-center text-slate-400 select-none dark:text-slate-500">
                      <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                  )}

                  <div
                    style={isWave ? { animationDelay: `${idx * 55}ms` } : undefined}
                    className={`relative flex aspect-square shrink-0 transform-gpu items-center justify-center border font-mono font-extrabold shadow-xs transition-[transform,scale,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      SIZE_CLASSES[size]
                    } ${isWave ? 'otp-success-wave' : ''} ${
                      disabled ? 'opacity-50' : ''
                    } ${
                      hasError
                        ? isSlotActive
                          ? 'border-rose-500 bg-rose-500/[0.08] text-rose-600 ring-2 ring-rose-500/25 dark:text-rose-400'
                          : 'border-rose-500/80 bg-rose-500/[0.06] text-rose-600 dark:text-rose-400'
                        : isSlotActive
                          ? 'border-primary bg-primary/[0.06] text-slate-900 ring-2 ring-primary/25 dark:text-white'
                          : char
                            ? 'border-primary/50 bg-primary/[0.04] text-slate-900 dark:text-white'
                            : 'border-slate-200/80 bg-slate-100 text-slate-900 dark:border-slate-800/80 dark:bg-slate-950/50 dark:text-white'
                    }`}
                  >
                    {displayChar && (
                      <span
                        key={`${idx}-${charVersion}`}
                        style={{ animationDelay: `${charDelay}ms` }}
                        className="otp-char-in inline-block"
                      >
                        {displayChar}
                      </span>
                    )}

                    {showEmptyCaret && (
                      <span
                        className={`otp-caret-blink inline-block rounded-full ${CARET_CLASSES[size]} ${
                          hasError ? 'bg-rose-500 dark:bg-rose-400' : 'bg-primary'
                        }`}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}
    </div>
  );
}
