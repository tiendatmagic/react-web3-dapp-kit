import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';

export type CopySize = 'sm' | 'md' | 'lg';

export interface CopyToClipboardProps {
  text: string;
  label?: string;
  size?: CopySize;
  title?: string;
  className?: string;
  onCopy?: () => void;
}

export function CopyToClipboard({
  text,
  label,
  size = 'md',
  title,
  className = '',
  onCopy,
}: CopyToClipboardProps) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    if (!text) return;
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      const prevActive = document.activeElement as HTMLElement | null;
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '0';
      textarea.style.left = '0';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      try {
        textarea.focus();
        textarea.select();
        textarea.setSelectionRange(0, text.length);
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      } finally {
        document.body.removeChild(textarea);
        prevActive?.focus();
      }
    }

    if (!ok || !mountedRef.current) return;
    setCopied(true);
    onCopy?.();
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      if (mountedRef.current) setCopied(false);
      timerRef.current = null;
    }, 1800);
  }

  const sizingClass = label
    ? size === 'sm'
      ? 'px-2.5 py-1 text-[10px]'
      : size === 'md'
        ? 'px-3 py-1.5 text-[11px]'
        : 'px-4 py-2 text-xs'
    : size === 'sm'
      ? 'h-7 w-7 p-0 text-[10px]'
      : size === 'md'
        ? 'h-8.5 w-8.5 p-0 text-[11px]'
        : 'h-10 w-10 p-0 text-xs';

  const iconBoxSize = size === 'sm' ? 'h-3 w-3' : size === 'md' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={copied ? t('common.copied') : title ?? t('common.copy')}
      aria-label={copied ? t('common.copied') : title ?? t('common.copy')}
      className={[
        'inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border font-bold tracking-tight select-none transition-[transform,scale,background-color] duration-150 active:scale-95',
        sizingClass,
        copied
          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
          : 'border-primary/20 bg-primary/10 text-primary hover:bg-primary/20',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className={`relative inline-flex shrink-0 items-center justify-center ${iconBoxSize}`}>
        <Copy
          strokeWidth={2}
          className={`absolute inset-0 h-full w-full transform-gpu transition-[transform,scale,rotate,opacity] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            copied ? 'scale-50 -rotate-45 opacity-0' : 'scale-100 rotate-0 opacity-100'
          }`}
        />
        <Check
          strokeWidth={2.5}
          className={`absolute inset-0 h-full w-full transform-gpu transition-[transform,scale,rotate,opacity] duration-150 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            copied ? 'scale-100 rotate-0 opacity-100' : 'scale-50 rotate-45 opacity-0'
          }`}
        />
      </span>
      {label && (
        <span className="whitespace-nowrap text-[10px] font-bold">
          {copied ? t('common.copied') : label}
        </span>
      )}
    </button>
  );
}
