import { createContext, useContext, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionContextValue {
  multiple: boolean;
  expandedIds: Set<string>;
  toggle: (id: string) => void;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

export interface AccordionProps {
  multiple?: boolean;
  defaultExpanded?: string[];
  className?: string;
  children: ReactNode;
}

export function Accordion({
  multiple = false,
  defaultExpanded = [],
  className = '',
  children,
}: AccordionProps) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set(defaultExpanded));

  function toggle(id: string) {
    setExpandedIds((prev) => {
      const next = new Set(multiple ? prev : []);
      if (prev.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <AccordionContext.Provider value={{ multiple, expandedIds, toggle }}>
      <div className={`space-y-3 ${className}`.trim()}>{children}</div>
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps {
  id: string;
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

export function AccordionItem({
  id,
  title,
  subtitle,
  defaultOpen = false,
  disabled = false,
  className = '',
  children,
}: AccordionItemProps) {
  const ctx = useContext(AccordionContext);
  const [localOpen, setLocalOpen] = useState(defaultOpen);

  const expanded = ctx ? ctx.expandedIds.has(id) : localOpen;
  const handleToggle = () => {
    if (disabled) return;
    if (ctx) {
      ctx.toggle(id);
    } else {
      setLocalOpen((prev) => !prev);
    }
  };

  return (
    <div
      className={`overflow-hidden rounded-xl border transition-[background-color,box-shadow] duration-300 ${
        expanded
          ? 'border-primary/40 bg-white dark:bg-slate-900/90'
          : 'border-slate-200/80 bg-slate-100/80 hover:bg-slate-100/70 dark:border-slate-800/80 dark:bg-slate-900/50 dark:hover:bg-slate-900/80'
      } ${className}`.trim()}
    >
      <button
        type="button"
        disabled={disabled}
        aria-expanded={expanded}
        onClick={handleToggle}
        className="flex w-full cursor-pointer items-center justify-between rounded-xl px-5 py-4 text-left text-sm text-slate-900 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-inset disabled:cursor-not-allowed disabled:opacity-50 sm:text-base dark:text-white"
      >
        <div className="flex flex-col gap-0.5">
          <span className={`font-bold ${expanded ? 'text-primary' : 'text-slate-900 dark:text-white'}`}>
            {title}
          </span>
          {subtitle && (
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {subtitle}
            </span>
          )}
        </div>
        <span
          className={`ml-3 inline-flex shrink-0 origin-center items-center justify-center transition-transform duration-300 ${
            expanded ? 'rotate-180 text-primary' : 'text-slate-400'
          }`}
        >
          <ChevronDown className="h-4 w-4" strokeWidth={2} />
        </span>
      </button>

      <div
        inert={!expanded}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-slate-200/60 px-5 pt-3 pb-5 text-sm font-normal leading-relaxed text-slate-700 dark:border-slate-800/80 dark:text-slate-200">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
