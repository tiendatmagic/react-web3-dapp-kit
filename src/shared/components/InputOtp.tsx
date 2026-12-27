import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type CompositionEvent,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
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

function buildSlots(val: string, len: number): string[] {
  return Array.from({ length: len }, (_, i) => val[i] ?? '');
}

function getLastFilledIndex(slots: string[]): number {
  for (let i = slots.length - 1; i >= 0; i -= 1) {
    if (slots[i]) return i;
  }
  return -1;
}

function getMaxSelectableIndex(slots: string[], len: number): number {
  return Math.min(getLastFilledIndex(slots) + 1, len - 1);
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
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shakeTimerRef = useRef<number | null>(null);
  const waveTimerRef = useRef<number | null>(null);
  const shakeRafRef = useRef<number | null>(null);
  const waveRafRef = useRef<number | null>(null);
  const selectionTimerRef = useRef<number | null>(null);
  const isComposingRef = useRef(false);
  const prevInvalidRef = useRef<boolean>(invalid || Boolean(error));
  const prevCompleteRef = useRef<boolean>(value.length >= safeLength);
  const charVersionsRef = useRef<number[]>(Array.from({ length: safeLength }, () => 0));
  const charDelaysRef = useRef<number[]>(Array.from({ length: safeLength }, () => 0));

  const [slots, setSlots] = useState<string[]>(() =>
    buildSlots(sanitizeString(value, type, uppercase, safeLength), safeLength),
  );
  const slotsRef = useRef<string[]>(slots);
  slotsRef.current = slots;
  const [isFocused, setIsFocused] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number>(() =>
    getMaxSelectableIndex(buildSlots(sanitizeString(value, type, uppercase, safeLength), safeLength), safeLength),
  );
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [isWave, setIsWave] = useState(false);
  const [, bump] = useState(0);

  const hasError = invalid || Boolean(error);
  const joinedValue = slots.join('');

  function syncSelection(selectAll = false) {
    if (selectionTimerRef.current !== null) {
      window.clearTimeout(selectionTimerRef.current);
      selectionTimerRef.current = null;
    }
    selectionTimerRef.current = window.setTimeout(() => {
      selectionTimerRef.current = null;
      const el = inputRef.current;
      if (!el || document.activeElement !== el) return;
      try {
        if (selectAll) {
          el.setSelectionRange(0, el.value.length);
        } else {
          const end = el.value.length;
          el.setSelectionRange(end, end);
        }
      } catch {
        return;
      }
    }, 0);
  }

  function triggerShake() {
    if (disabled) return;
    if (shakeRafRef.current !== null) {
      window.cancelAnimationFrame(shakeRafRef.current);
      shakeRafRef.current = null;
    }
    if (shakeTimerRef.current !== null) {
      window.clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = null;
    }
    setIsShaking(false);
    shakeRafRef.current = window.requestAnimationFrame(() => {
      shakeRafRef.current = null;
      setIsShaking(true);
      shakeTimerRef.current = window.setTimeout(() => {
        setIsShaking(false);
        shakeTimerRef.current = null;
      }, 420);
    });
  }

  function triggerWave() {
    if (waveRafRef.current !== null) {
      window.cancelAnimationFrame(waveRafRef.current);
      waveRafRef.current = null;
    }
    if (waveTimerRef.current !== null) {
      window.clearTimeout(waveTimerRef.current);
      waveTimerRef.current = null;
    }
    setIsWave(false);
    waveRafRef.current = window.requestAnimationFrame(() => {
      waveRafRef.current = null;
      setIsWave(true);
      waveTimerRef.current = window.setTimeout(() => {
        setIsWave(false);
        waveTimerRef.current = null;
      }, 950);
    });
  }

  useEffect(() => {
    return () => {
      if (shakeRafRef.current !== null) window.cancelAnimationFrame(shakeRafRef.current);
      if (waveRafRef.current !== null) window.cancelAnimationFrame(waveRafRef.current);
      if (shakeTimerRef.current !== null) window.clearTimeout(shakeTimerRef.current);
      if (waveTimerRef.current !== null) window.clearTimeout(waveTimerRef.current);
      if (selectionTimerRef.current !== null) window.clearTimeout(selectionTimerRef.current);
    };
  }, []);

  useEffect(() => {
    slotRefs.current.length = safeLength;
    const sanitized = sanitizeString(value, type, uppercase, safeLength);
    const prev = slotsRef.current;
    if (prev.length === safeLength && prev.join('') === sanitized) return;
    const next = buildSlots(sanitized, safeLength);
    let stagger = 0;
    let changed = false;
    for (let i = 0; i < safeLength; i += 1) {
      if (next[i] && next[i] !== prev[i]) {
        charVersionsRef.current[i] = (charVersionsRef.current[i] ?? 0) + 1;
        charDelaysRef.current[i] = stagger * 40;
        stagger += 1;
        changed = true;
      }
    }
    slotsRef.current = next;
    setSlots(next);
    setIsAllSelected(false);
    setFocusedIndex((idx) => Math.min(idx, getMaxSelectableIndex(next, safeLength)));
    if (changed) bump((n) => n + 1);
  }, [safeLength, type, uppercase, value]);

  useEffect(() => {
    if (disabled) {
      setIsFocused(false);
      setIsAllSelected(false);
      setHoveredIndex(null);
    }
  }, [disabled]);

  useEffect(() => {
    if (readOnly) {
      setHoveredIndex(null);
    }
  }, [readOnly]);

  useEffect(() => {
    if (hasError && !prevInvalidRef.current) {
      triggerShake();
    }
    prevInvalidRef.current = hasError;
  }, [hasError]);

  useEffect(() => {
    const complete = slots.every((c) => Boolean(c));
    if (complete && !prevCompleteRef.current && !hasError) {
      triggerWave();
    }
    prevCompleteRef.current = complete;
  }, [hasError, slots]);

  function commitSlots(
    nextSlots: string[],
    nextFocus: number,
    isBulk = false,
    bulkStart = 0,
  ) {
    let changed = false;
    let order = 0;
    for (let i = 0; i < safeLength; i += 1) {
      if (nextSlots[i] && nextSlots[i] !== slots[i]) {
        charVersionsRef.current[i] = (charVersionsRef.current[i] ?? 0) + 1;
        charDelaysRef.current[i] = isBulk && i >= bulkStart ? Math.min(order * 35, 210) : 0;
        order += 1;
        changed = true;
      }
    }
    if (changed) bump((n) => n + 1);

    const prevVal = slots.join('');
    const nextVal = nextSlots.join('');
    const clampedFocus = Math.max(0, Math.min(nextFocus, safeLength - 1));

    slotsRef.current = nextSlots;
    setSlots(nextSlots);
    setFocusedIndex(clampedFocus);
    syncSelection(false);

    if (nextVal !== prevVal) {
      onChange(nextVal);
      if (nextSlots.every((c) => Boolean(c))) {
        onComplete?.(nextVal);
      }
    }
  }

  function clearAllSlots() {
    setIsAllSelected(false);
    commitSlots(buildSlots('', safeLength), 0, false);
  }

  function replaceAllSlots(text: string) {
    const cleaned = sanitizeString(text, type, uppercase, safeLength);
    if (!cleaned) {
      triggerShake();
      return;
    }
    const nextSlots = buildSlots(cleaned, safeLength);
    const nextFocus = Math.min(cleaned.length, safeLength - 1);
    setIsAllSelected(false);
    commitSlots(nextSlots, nextFocus, cleaned.length > 1, 0);
  }

  function insertTextAtCursor(text: string) {
    const cleaned = sanitizeString(text, type, uppercase, safeLength);
    if (!cleaned) {
      triggerShake();
      return;
    }
    if (isAllSelected) {
      replaceAllSlots(cleaned);
      return;
    }
    const startIdx = Math.max(0, Math.min(focusedIndex, safeLength - 1));
    const toInsert = cleaned.slice(0, safeLength - startIdx);
    const nextSlots = [...slots];
    for (let i = 0; i < toInsert.length; i += 1) {
      nextSlots[startIdx + i] = toInsert[i];
    }
    const nextFocus = Math.min(startIdx + toInsert.length, safeLength - 1);
    commitSlots(nextSlots, nextFocus, toInsert.length > 1, startIdx);
  }

  function handleBackspace() {
    if (isAllSelected) {
      clearAllSlots();
      return;
    }
    const nextSlots = [...slots];
    if (nextSlots[focusedIndex]) {
      nextSlots[focusedIndex] = '';
      commitSlots(nextSlots, focusedIndex, false);
      return;
    }
    let targetIdx = focusedIndex - 1;
    while (targetIdx >= 0 && !nextSlots[targetIdx]) {
      targetIdx -= 1;
    }
    if (targetIdx >= 0) {
      nextSlots[targetIdx] = '';
      commitSlots(nextSlots, targetIdx, false);
    }
  }

  function handleDelete() {
    if (isAllSelected) {
      clearAllSlots();
      return;
    }
    const nextSlots = [...slots];
    if (nextSlots[focusedIndex]) {
      nextSlots[focusedIndex] = '';
      commitSlots(nextSlots, focusedIndex, false);
    }
  }

  function resolveSlotIndexFromPoint(clientX: number): number {
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    for (let i = 0; i < safeLength; i += 1) {
      const el = slotRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (clientX >= rect.left && clientX <= rect.right) return i;
      const dist = Math.abs(clientX - (rect.left + rect.width / 2));
      if (dist < closestDistance) {
        closestDistance = dist;
        closestIndex = i;
      }
    }
    return closestIndex;
  }

  function handleOverlayClick(e: MouseEvent<HTMLInputElement>) {
    if (disabled) return;
    setIsAllSelected(false);
    if (readOnly) {
      inputRef.current?.focus();
      return;
    }
    const clickedIdx = resolveSlotIndexFromPoint(e.clientX);
    const maxSelectable = getMaxSelectableIndex(slots, safeLength);
    setFocusedIndex(Math.max(0, Math.min(clickedIdx, maxSelectable)));
    inputRef.current?.focus();
    syncSelection(false);
  }

  function handleOverlayMouseMove(e: MouseEvent<HTMLInputElement>) {
    if (disabled || readOnly) {
      setHoveredIndex(null);
      return;
    }
    const idx = resolveSlotIndexFromPoint(e.clientX);
    setHoveredIndex((prev) => (prev === idx ? prev : idx));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (disabled) return;
    if (isComposingRef.current || e.nativeEvent.isComposing || e.keyCode === 229) return;

    const isMetaOrCtrl = e.ctrlKey || e.metaKey;
    if (isMetaOrCtrl && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      if (joinedValue.length > 0) {
        setIsAllSelected(true);
        syncSelection(true);
      }
      return;
    }
    if (isMetaOrCtrl || e.altKey) return;

    const maxSelectable = getMaxSelectableIndex(slots, safeLength);
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setIsAllSelected(false);
      setFocusedIndex((prev) => Math.max(0, prev - 1));
      syncSelection(false);
      return;
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setIsAllSelected(false);
      setFocusedIndex((prev) => Math.min(maxSelectable, prev + 1));
      syncSelection(false);
      return;
    }
    if (e.key === 'Home') {
      e.preventDefault();
      setIsAllSelected(false);
      setFocusedIndex(0);
      syncSelection(false);
      return;
    }
    if (e.key === 'End') {
      e.preventDefault();
      setIsAllSelected(false);
      setFocusedIndex(maxSelectable);
      syncSelection(false);
      return;
    }

    if (readOnly) return;

    if (e.key === 'Backspace') {
      e.preventDefault();
      handleBackspace();
      return;
    }
    if (e.key === 'Delete') {
      e.preventDefault();
      handleDelete();
      return;
    }
    if (e.key.length === 1) {
      e.preventDefault();
      insertTextAtCursor(e.key);
    }
  }

  function handleBeforeInput(e: FormEvent<HTMLInputElement>) {
    if (disabled || readOnly || isComposingRef.current) return;
    const native = e.nativeEvent as InputEvent;
    if (native.inputType === 'deleteContentBackward') {
      e.preventDefault();
      handleBackspace();
      return;
    }
    if (native.inputType === 'deleteContentForward') {
      e.preventDefault();
      handleDelete();
      return;
    }
    if (native.inputType === 'insertText' && native.data) {
      e.preventDefault();
      insertTextAtCursor(native.data);
    }
  }

  function handleChange(raw: string) {
    if (disabled || readOnly || isComposingRef.current) return;
    const cleaned = sanitizeString(raw, type, uppercase, safeLength);
    if (cleaned === joinedValue) return;
    if (!cleaned) {
      clearAllSlots();
      return;
    }
    if (cleaned.length >= safeLength) {
      replaceAllSlots(cleaned);
      return;
    }
    if (cleaned.length === joinedValue.length + 1) {
      for (let i = 0; i < cleaned.length; i += 1) {
        if (joinedValue[i] !== cleaned[i]) {
          insertTextAtCursor(cleaned[i]);
          return;
        }
      }
    }
    replaceAllSlots(cleaned);
  }

  function handleCompositionEnd(e: CompositionEvent<HTMLInputElement>) {
    isComposingRef.current = false;
    if (disabled || readOnly) return;
    if (e.data) {
      insertTextAtCursor(e.data);
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    if (disabled || readOnly) return;
    const pasted = e.clipboardData.getData('text');
    const cleaned = sanitizeString(pasted, type, uppercase, safeLength);
    if (!cleaned) {
      triggerShake();
      return;
    }
    if (isAllSelected || cleaned.length >= safeLength) {
      replaceAllSlots(cleaned);
      return;
    }
    insertTextAtCursor(cleaned);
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
            autoComplete={mask ? 'off' : type === 'numeric' ? 'one-time-code' : 'off'}
            value={joinedValue}
            disabled={disabled}
            readOnly={readOnly}
            aria-label={label || 'One-time password'}
            aria-invalid={hasError}
            onClick={handleOverlayClick}
            onMouseMove={handleOverlayMouseMove}
            onMouseLeave={() => setHoveredIndex(null)}
            onBeforeInput={handleBeforeInput}
            onChange={(e) => handleChange(e.target.value)}
            onCompositionStart={() => {
              isComposingRef.current = true;
            }}
            onCompositionEnd={handleCompositionEnd}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            onFocus={() => {
              if (disabled) return;
              setIsFocused(true);
              setFocusedIndex((idx) => Math.min(idx, getMaxSelectableIndex(slots, safeLength)));
              syncSelection(false);
            }}
            onBlur={() => {
              setIsFocused(false);
              setIsAllSelected(false);
              isComposingRef.current = false;
            }}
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
            {slots.map((char, idx) => {
              const needsSep =
                showSeparator && groupSize > 0 && idx > 0 && idx % groupSize === 0;
              const isSlotActive =
                isFocused &&
                !disabled &&
                !readOnly &&
                (isAllSelected ? Boolean(char) : idx === focusedIndex);
              const isSlotHovered =
                !disabled && !readOnly && !isSlotActive && hoveredIndex === idx;
              const showEmptyCaret =
                isFocused && !disabled && !readOnly && !isAllSelected && idx === focusedIndex && !char;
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
                    ref={(el) => {
                      slotRefs.current[idx] = el;
                    }}
                    style={isWave ? { animationDelay: `${idx * 55}ms` } : undefined}
                    className={`relative flex aspect-square shrink-0 transform-gpu items-center justify-center border font-mono font-extrabold shadow-xs transition-[transform,scale,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      SIZE_CLASSES[size]
                    } ${isWave ? 'otp-success-wave' : ''} ${
                      disabled ? 'opacity-50' : ''
                    } ${
                      hasError
                        ? isSlotActive
                          ? 'z-10 -translate-y-0.5 scale-[1.05] border-rose-500 bg-rose-500/[0.08] text-rose-600 ring-2 ring-rose-500/25 dark:text-rose-400'
                          : 'border-rose-500/80 bg-rose-500/[0.06] text-rose-600 dark:text-rose-400'
                        : isSlotActive
                          ? 'z-10 -translate-y-0.5 scale-[1.05] border-primary bg-primary/[0.08] text-slate-900 ring-2 ring-primary/25 dark:text-white'
                          : isSlotHovered
                            ? 'border-primary/70 bg-primary/[0.04] text-slate-900 dark:text-white'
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
