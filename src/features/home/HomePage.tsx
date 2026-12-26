import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Search } from 'lucide-react';
import {
  COMPONENT_CATALOG,
  COMPONENT_CATEGORIES,
  type ComponentCategory,
} from '@/core/config/component-catalog.config';
import { useI18n } from '@/core/contexts/i18n.context';
import {
  Button,
  EmptyState,
  SearchInput,
  TabGroup,
  type TabOption,
} from '@/shared/components';
import { ComponentPreview } from './components/ComponentPreview';

interface HomePageProps {
  search: string;
  onNavigate: (path: string) => void;
}

function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function parseCategoryFromSearch(search: string): 'all' | ComponentCategory {
  const params = new URLSearchParams(search);
  const raw = params.get('category');
  const valid = COMPONENT_CATEGORIES.some((c) => c.id === raw);
  return valid && raw ? (raw as 'all' | ComponentCategory) : 'all';
}

export function HomePage({ search, onNavigate }: HomePageProps) {
  const { t } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | ComponentCategory>(() =>
    parseCategoryFromSearch(search),
  );

  useEffect(() => {
    setActiveCategory(parseCategoryFromSearch(search));
  }, [search]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: COMPONENT_CATALOG.length };
    for (const item of COMPONENT_CATALOG) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const categoryOptions = useMemo<TabOption<'all' | ComponentCategory>[]>(
    () =>
      COMPONENT_CATEGORIES.map((cat) => ({
        value: cat.id,
        label: t(cat.labelKey),
        badge: categoryCounts[cat.id] ?? 0,
      })),
    [t, categoryCounts],
  );

  const filteredComponents = useMemo(() => {
    const query = normalizeSearchText(searchQuery);
    return COMPONENT_CATALOG.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      if (!query) return true;
      const haystack = normalizeSearchText(
        [
          item.title,
          item.slug,
          item.route,
          t(item.descKey),
          t(`catalog.categories.${item.category}`),
          ...item.keywords,
        ].join(' '),
      );
      return haystack.includes(query);
    });
  }, [activeCategory, searchQuery, t]);

  function handleCategoryChange(next: 'all' | ComponentCategory) {
    setActiveCategory(next);
    const nextUrl = next === 'all' ? '/' : `/?category=${next}`;
    if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
      window.history.replaceState({ path: nextUrl }, '', nextUrl);
    }
  }

  function resetFilters() {
    setSearchQuery('');
    handleCategoryChange('all');
  }

  return (
    <div className="space-y-6 md:space-y-8">
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="min-w-0 space-y-2">
            <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl md:text-4xl dark:text-white">
              {t('catalog.title')}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed font-medium text-slate-500 sm:text-base dark:text-slate-400">
              {t('catalog.subtitle')}
            </p>
          </div>

          <div className="w-full shrink-0 md:w-80">
            <SearchInput
              value={searchQuery}
              onChange={(val) => setSearchQuery(val)}
              placeholder={t('catalog.search_placeholder')}
            />
          </div>
        </div>

        <div className="no-scrollbar w-full overflow-x-auto">
          <TabGroup
            options={categoryOptions}
            value={activeCategory}
            onChange={handleCategoryChange}
            size="md"
          />
        </div>
      </section>

      {filteredComponents.length > 0 ? (
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredComponents.map((item) => (
            <a
              key={item.slug}
              href={item.route}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                  e.preventDefault();
                  onNavigate(item.route);
                }
              }}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/70 bg-white shadow-xs select-none transition-[background-color,box-shadow,transform] duration-200 hover:shadow-md dark:border-slate-800/70 dark:bg-slate-900"
            >
              <ComponentPreview slug={item.slug} />

              <div className="flex flex-1 flex-col space-y-2 p-4">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-base leading-snug font-extrabold tracking-tight text-slate-900 group-hover:text-primary dark:text-white">
                    {item.title}
                  </h2>
                  {item.isFeatured ? (
                    <span className="inline-flex shrink-0 items-center gap-1.5 pt-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{t('catalog.featured_badge')}</span>
                    </span>
                  ) : (
                    <span className="shrink-0 pt-0.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                      {t(`catalog.categories.${item.category}`)}
                    </span>
                  )}
                </div>

                <p className="line-clamp-2 flex-1 text-xs leading-relaxed font-medium text-slate-500 dark:text-slate-400">
                  {t(item.descKey)}
                </p>

                <div className="flex items-center justify-between pt-2 font-mono text-[11px] text-slate-400 dark:text-slate-500">
                  <span className="truncate">{item.route}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 transform-gpu text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary"
                    strokeWidth={2.2}
                  />
                </div>
              </div>
            </a>
          ))}
        </section>
      ) : (
        <div className="rounded-xl border border-slate-200/70 bg-white/80 p-8 sm:p-12 dark:border-slate-800/70 dark:bg-slate-900/60">
          <EmptyState
            icon={<Search className="h-6 w-6" strokeWidth={2} />}
            title={t('catalog.empty_title')}
            description={t('catalog.empty_desc')}
          >
            <Button variant="secondary" size="sm" onClick={resetFilters}>
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.2} />
              {t('catalog.reset_filter')}
            </Button>
          </EmptyState>
        </div>
      )}
    </div>
  );
}
