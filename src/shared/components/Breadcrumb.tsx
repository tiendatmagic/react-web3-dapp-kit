import { useEffect, useRef, type ReactNode } from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';

export interface BreadcrumbItem {
  label: string;
  icon?: ReactNode;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  showHome?: boolean;
  onHomeClick?: () => void;
  className?: string;
}

export function Breadcrumb({
  items,
  showHome = true,
  onHomeClick,
  className = '',
}: BreadcrumbProps) {
  const { t } = useI18n();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    function handleWheel(e: WheelEvent) {
      if (el && el.scrollWidth > el.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        const atStart = el.scrollLeft <= 0 && e.deltaY < 0;
        const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 && e.deltaY > 0;
        if (!atStart && !atEnd) {
          e.preventDefault();
          el.scrollLeft += e.deltaY;
        }
      }
    }
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label={t('common.breadcrumb')}
      className={`custom-scrollbar flex max-w-full min-w-0 flex-nowrap items-center overflow-x-auto overscroll-x-contain pt-1 pb-1.5 text-sm font-bold whitespace-nowrap text-slate-500 select-none dark:text-slate-400 ${className}`.trim()}
    >
      {showHome &&
        (onHomeClick ? (
          <button
            type="button"
            onClick={onHomeClick}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 hover:text-primary"
          >
            <Home className="h-4 w-4" strokeWidth={2} />
            <span>{t('nav.home')}</span>
          </button>
        ) : (
          <span className="inline-flex shrink-0 items-center gap-1.5">
            <Home className="h-4 w-4" strokeWidth={2} />
            <span>{t('nav.home')}</span>
          </span>
        ))}

      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex shrink-0 items-center">
            {(showHome || idx > 0) && (
              <ChevronRight
                className="mx-2 h-3.5 w-3.5 shrink-0 text-slate-300 dark:text-slate-700"
                strokeWidth={2}
              />
            )}

            {!isLast && (item.onClick || item.href) ? (
              item.href ? (
                <a
                  href={item.href}
                  onClick={
                    item.onClick
                      ? (e) => {
                          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                            e.preventDefault();
                            item.onClick?.();
                          }
                        }
                      : undefined
                  }
                  className="inline-flex shrink-0 items-center gap-1.5 hover:text-primary"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 hover:text-primary"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              )
            ) : (
              <span
                aria-current={isLast ? 'page' : undefined}
                className={`inline-flex shrink-0 items-center gap-1.5 ${
                  isLast ? 'font-extrabold text-primary' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
