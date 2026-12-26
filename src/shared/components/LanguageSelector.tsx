import { useEffect, useRef, useState } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '@/core/i18n/i18n.types';
import { useI18n } from '@/core/contexts/i18n.context';
import { Button } from '@/shared/components/Button';

export function LanguageSelector() {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const current = SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];

  return (
    <div className="relative" ref={ref}>
      <Button
        variant="outline"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={t('language.select')}
        className="h-10 px-2 font-bold sm:px-2.5"
      >
        <Globe className="hidden h-4 w-4 opacity-80 sm:block" strokeWidth={2} />
        <span className="text-xs sm:text-sm">{current.shortLabel}</span>
        <ChevronDown className="h-3.5 w-3.5 opacity-60" strokeWidth={2} />
      </Button>

      {open && (
        <div className="glass-popover animate-popover-in absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-xl p-1.5">
          <p className="form-label whitespace-nowrap px-2.5 py-1.5">
            {t('language.select')}
          </p>
          {SUPPORTED_LANGUAGES.map((item) => {
            const active = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => {
                  setLang(item.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-sm font-semibold select-none transition-[background-color,opacity] duration-150 ${
                  active
                    ? 'bg-primary/[0.08] text-primary dark:bg-primary/[0.15]'
                    : 'text-slate-700 hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-slate-800/60'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="font-mono text-[11px] font-bold opacity-75">
                    {item.shortLabel}
                  </span>
                  <span className="truncate">{item.nativeName}</span>
                </span>
                {active && <Check className="h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={2.5} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
