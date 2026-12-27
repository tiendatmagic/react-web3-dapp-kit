import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

export interface TabOption<T extends string | number = string> {
  value: T;
  label: string;
  href?: string;
  icon?: ReactNode;
  badge?: string | number;
  dotClass?: string;
}

export interface TabGroupProps<T extends string | number = string> {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: 'sm' | 'md' | 'lg';
  flex?: boolean;
  className?: string;
  buttonClassName?: string;
}

export function TabGroup<T extends string | number = string>({
  options,
  value,
  onChange,
  size = 'md',
  flex = false,
  className = '',
  buttonClassName = '',
}: TabGroupProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLElement | null)[]>([]);
  const [slider, setSlider] = useState({ left: 0, width: 0, ready: false, animated: false });

  const activeIndex = options.findIndex((o) => o.value === value);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;
  const contentSignature = options
    .map((o) => `${String(o.value)}:${o.label}:${o.badge ?? ''}`)
    .join('|');
  const hasMeasuredRef = useRef(false);

  const measure = (animated: boolean) => {
    const activeBtn = btnRefs.current[activeIndexRef.current];
    if (!activeBtn) {
      hasMeasuredRef.current = false;
      setSlider((prev) => ({ ...prev, ready: false }));
      return;
    }
    hasMeasuredRef.current = true;
    setSlider({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
      animated,
    });
  };

  const scrollActiveIntoView = (smooth: boolean) => {
    const container = containerRef.current;
    const activeBtn = btnRefs.current[activeIndex];
    if (!container || !activeBtn) return;
    if (container.scrollWidth <= container.clientWidth) return;

    const edgePadding = 12;
    const btnLeft = activeBtn.offsetLeft;
    const btnRight = btnLeft + activeBtn.offsetWidth;
    const viewLeft = container.scrollLeft;
    const viewRight = viewLeft + container.clientWidth;

    if (btnLeft - edgePadding < viewLeft) {
      container.scrollTo({
        left: Math.max(0, btnLeft - edgePadding),
        behavior: smooth ? 'smooth' : 'auto',
      });
    } else if (btnRight + edgePadding > viewRight) {
      container.scrollTo({
        left: Math.min(
          container.scrollWidth - container.clientWidth,
          btnRight + edgePadding - container.clientWidth,
        ),
        behavior: smooth ? 'smooth' : 'auto',
      });
    }
  };

  useLayoutEffect(() => {
    btnRefs.current.length = options.length;
    const wasMeasured = hasMeasuredRef.current;
    measure(wasMeasured);
    scrollActiveIntoView(wasMeasured);
  }, [activeIndex, contentSignature, size, flex, options.length]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    let first = true;
    const ro = new ResizeObserver(() => {
      if (first) {
        first = false;
        return;
      }
      measure(false);
    });
    ro.observe(el);
    btnRefs.current.forEach((btn) => btn && ro.observe(btn));
    return () => ro.disconnect();
  }, [contentSignature, size, flex]);

  const pillSizeClass =
    size === 'sm' ? 'h-7 rounded-md' : size === 'lg' ? 'h-[38px] rounded-[10px]' : 'h-8 rounded-lg';

  return (
    <div
      ref={containerRef}
      role="tablist"
      className={`tab-group tab-group-${size} relative w-full select-none ${className}`.trim()}
    >
      {options.length > 0 && activeIndex !== -1 && (
        <div
          aria-hidden="true"
          style={{ width: `${slider.width}px`, left: `${slider.left}px` }}
          className={`tab-group-pill absolute top-1/2 -translate-y-1/2 z-0 border border-slate-200/40 bg-white shadow-sm dark:border-slate-700/50 dark:bg-slate-800 dark:shadow-slate-950/40 ${pillSizeClass} ${
            slider.animated
              ? 'transition-[left,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
              : ''
          } ${slider.ready ? 'opacity-100' : 'opacity-0'}`}
        />
      )}

      {options.map((opt, idx) => {
        const active = opt.value === value;
        const itemClass = `tab-item tab-item-${size} relative z-10 ${flex ? 'flex-1' : ''} ${
          active
            ? 'font-black text-primary'
            : 'text-slate-500 dark:text-slate-400'
        } ${buttonClassName}`.trim();

        const content = (
          <>
            {opt.dotClass && <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${opt.dotClass}`} />}
            {opt.icon && (
              <span className={`shrink-0 ${active ? 'text-primary' : 'text-slate-400'}`}>
                {opt.icon}
              </span>
            )}
            <span className="select-none">{opt.label}</span>
            {opt.badge !== undefined && opt.badge !== null && opt.badge !== '' && (
              <span
                className={`font-semibold tabular-nums select-none ${
                  active ? 'text-primary/75' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {opt.badge}
              </span>
            )}
          </>
        );

        if (opt.href) {
          return (
            <a
              key={String(opt.value)}
              ref={(el) => {
                btnRefs.current[idx] = el;
              }}
              href={opt.href}
              role="tab"
              aria-selected={active}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                  e.preventDefault();
                  onChange(opt.value);
                }
              }}
              className={itemClass}
            >
              {content}
            </a>
          );
        }

        return (
          <button
            key={String(opt.value)}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={itemClass}
          >
            {content}
          </button>
        );
      })}
    </div>
  );
}
