import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { SUPPORTED_LANGUAGES, type SupportedLang } from '@/core/i18n/i18n.types';
import { useI18n } from '@/core/contexts/i18n.context';
import {
  POPOVER_EXIT_MS,
  getPopoverMotionClass,
  useAnimatedPresence,
} from '@/core/hooks/useAnimatedPresence';
import { Button } from '@/shared/components/Button';

function LanguageFlag({ code, className }: { code: SupportedLang; className?: string }) {
  if (code === 'vi') {
    return (
      <svg viewBox="0 0 640 480" aria-hidden="true" className={className}>
        <rect width="640" height="480" fill="#da251d" />
        <polygon
          points="320,96 352.3,195.5 456.9,195.5 372.3,257 404.6,356.5 320,295 235.4,356.5 267.7,257 183.1,195.5 287.7,195.5"
          fill="#ff0"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 480" aria-hidden="true" className={className}>
      <rect width="640" height="480" fill="#bd3d44" />
      <path d="M0 55.4h640M0 129.2h640M0 203h640M0 276.9h640M0 350.8h640M0 424.6h640" stroke="#fff" strokeWidth="37" />
      <rect width="286" height="259" fill="#192f5d" />
      <path
        d="M28 34l7 21h22L39 68l7 21-18-13-18 13 7-21L0 55h21zM98 34l7 21h22l-18 13 7 21-18-13-18 13 7-21-18-13h22zM168 34l7 21h22l-18 13 7 21-18-13-18 13 7-21-18-13h22zM238 34l7 21h22l-18 13 7 21-18-13-18 13 7-21-18-13h22zM63 111l7 21h22l-18 13 7 21-18-13-18 13 7-21-18-13h22zM133 111l7 21h22l-18 13 7 21-18-13-18 13 7-21-18-13h22zM203 111l7 21h22l-18 13 7 21-18-13-18 13 7-21-18-13h22zM28 188l7 21h22l-18 13 7 21-18-13-18 13 7-21L0 209h21zM98 188l7 21h22l-18 13 7 21-18-13-18 13 7-21-18-13h22zM168 188l7 21h22l-18 13 7 21-18-13-18 13 7-21-18-13h22zM238 188l7 21h22l-18 13 7 21-18-13-18 13 7-21-18-13h22z"
        fill="#fff"
      />
    </svg>
  );
}

export function LanguageSelector() {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const { rendered, closing } = useAnimatedPresence(open, POPOVER_EXIT_MS);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const current = SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];

  return (
    <div className="relative" ref={ref}>
      <Button
        variant="outline"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={t('language.select')}
        aria-expanded={open}
        className="h-8 gap-1 px-1.5 font-bold min-[380px]:h-9 min-[380px]:gap-1.5 min-[380px]:px-2 sm:h-10 sm:px-2.5"
      >
        <LanguageFlag
          code={current.code}
          className="hidden h-3 w-4 shrink-0 overflow-hidden rounded-[2px] border border-slate-200/50 shadow-xs min-[360px]:block sm:h-3.5 sm:w-5 dark:border-slate-700/50"
        />
        <span className="text-xs sm:text-sm">{current.shortLabel}</span>
        <ChevronDown
          className={`h-3 w-3 opacity-60 transition-transform duration-150 min-[380px]:h-3.5 min-[380px]:w-3.5 ${open ? 'rotate-180' : ''}`}
          strokeWidth={2}
        />
      </Button>

      {rendered && (
        <div
          aria-hidden={closing || undefined}
          data-state={closing ? 'closing' : 'open'}
          className={`glass-popover absolute left-0 z-50 mt-2 w-44 overflow-hidden rounded-xl p-1.5 sm:right-0 sm:left-auto ${getPopoverMotionClass(
            'bottom',
            closing,
          )}`}
        >
          <p className="form-label whitespace-nowrap px-2.5 py-1.5">
            {t('language.select')}
          </p>
          <div role="listbox" className="space-y-0.5">
            {SUPPORTED_LANGUAGES.map((item) => {
              const active = item.code === lang;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    setLang(item.code);
                    setOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-semibold select-none transition-[background-color,opacity] duration-150 ${
                    active
                      ? 'bg-primary/[0.08] font-bold text-primary hover:bg-primary/[0.12] dark:bg-primary/[0.15] dark:hover:bg-primary/[0.2]'
                      : 'text-slate-700 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800/70 dark:hover:text-white'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <LanguageFlag
                      code={item.code}
                      className="h-3.5 w-5 shrink-0 overflow-hidden rounded-[2px] border border-slate-200/50 shadow-xs dark:border-slate-700/50"
                    />
                    <span className="truncate">{item.nativeName}</span>
                  </span>
                  {active && <Check className="h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
