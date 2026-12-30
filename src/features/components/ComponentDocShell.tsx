import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Code2, Eye } from 'lucide-react';
import { getCatalogNeighbors } from '@/core/config/component-catalog.config';
import { useI18n } from '@/core/contexts/i18n.context';
import { FADE_EXIT_MS, useAnimatedPresence } from '@/core/hooks/useAnimatedPresence';
import {
  Breadcrumb,
  CodeBlock,
  TabGroup,
  type BreadcrumbItem,
  type TabOption,
} from '@/shared/components';

interface ComponentDocShellProps {
  slug: string;
  demoCode: string;
  demoFileName: string;
  onNavigate: (path: string) => void;
  children: ReactNode;
}

export function ComponentDocShell({
  slug,
  demoCode,
  demoFileName,
  onNavigate,
  children,
}: ComponentDocShellProps) {
  const { t } = useI18n();
  const [activeView, setActiveView] = useState<'preview' | 'code'>('preview');
  const codePresence = useAnimatedPresence(activeView === 'code', FADE_EXIT_MS);

  useEffect(() => {
    setActiveView('preview');
  }, [slug]);

  const { current, prev, next } = useMemo(() => getCatalogNeighbors(slug), [slug]);

  const breadcrumbs = useMemo<BreadcrumbItem[]>(() => {
    if (!current) return [];
    return [
      {
        label: t(`catalog.categories.${current.category}`),
        href: `/?category=${current.category}`,
        onClick: () => onNavigate(`/?category=${current.category}`),
      },
      { label: current.title },
    ];
  }, [current, t, onNavigate]);

  const viewTabs = useMemo<TabOption<'preview' | 'code'>[]>(
    () => [
      {
        value: 'preview',
        label: t('catalog.example_preview'),
        icon: <Eye className="h-3.5 w-3.5" strokeWidth={2} />,
      },
      {
        value: 'code',
        label: t('catalog.example_code'),
        icon: <Code2 className="h-3.5 w-3.5" strokeWidth={2} />,
      },
    ],
    [t],
  );

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, path: string) {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      onNavigate(path);
    }
  }

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="space-y-4">
        <div className="flex max-w-full min-w-0 flex-wrap items-center justify-between gap-3">
          <Breadcrumb items={breadcrumbs} showHome onHomeClick={() => onNavigate('/')} />
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-bold text-slate-500 select-none transition-[transform,scale] duration-150 hover:text-primary active:scale-95 dark:text-slate-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span>{t('catalog.back_to_catalog')}</span>
          </a>
        </div>

        {current && (
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="min-w-0 space-y-1.5">
              <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {current.title}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed font-medium text-slate-500 dark:text-slate-400">
                {t(current.descKey)}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-slate-400 select-all dark:text-slate-500">
                {current.route}
              </span>
              <div className="w-fit">
                <TabGroup
                  size="sm"
                  options={viewTabs}
                  value={activeView}
                  onChange={(mode) => setActiveView(mode)}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div
        className={
          codePresence.rendered ? 'hidden' : 'w-full animate-fade-in'
        }
      >
        {children}
      </div>

      {codePresence.rendered && (
        <section
          aria-hidden={codePresence.closing || undefined}
          className={
            codePresence.closing
              ? 'animate-fade-out pointer-events-none'
              : 'animate-fade-in'
          }
        >
          <CodeBlock
            code={demoCode}
            language="tsx"
            fileName={demoFileName}
            showCopyButton
            showLineNumbers
            maxHeight="560px"
          />
        </section>
      )}

      {(prev || next) && (
        <nav className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
          {prev ? (
            <a
              href={prev.route}
              onClick={(e) => handleNavClick(e, prev.route)}
              className="group flex transform-gpu items-center gap-3 rounded-xl border border-slate-200/60 bg-white/80 p-4 select-none transition-[transform,translate,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-900/60"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 group-hover:bg-primary/10 group-hover:text-primary dark:bg-slate-800 dark:text-slate-400">
                <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
              </span>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500">
                  {t('catalog.prev_component')}
                </span>
                <span className="block truncate text-sm font-extrabold text-slate-800 dark:text-white">
                  {prev.title}
                </span>
              </div>
            </a>
          ) : (
            <div className="hidden sm:block" />
          )}

          {next && (
            <a
              href={next.route}
              onClick={(e) => handleNavClick(e, next.route)}
              className="group flex transform-gpu items-center justify-end gap-3 rounded-xl border border-slate-200/60 bg-white/80 p-4 text-right select-none transition-[transform,translate,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/60 dark:bg-slate-900/60"
            >
              <div className="min-w-0">
                <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500">
                  {t('catalog.next_component')}
                </span>
                <span className="block truncate text-sm font-extrabold text-slate-800 dark:text-white">
                  {next.title}
                </span>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 group-hover:bg-primary/10 group-hover:text-primary dark:bg-slate-800 dark:text-slate-400">
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
              </span>
            </a>
          )}
        </nav>
      )}
    </div>
  );
}
