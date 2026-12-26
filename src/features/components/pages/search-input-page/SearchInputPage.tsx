import { useState } from 'react';
import { Card, SearchInput, Switch } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function SearchInputDemo() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="form-label">Search Sizes &amp; Loading</span>
        <Switch checked={loading} onChange={setLoading} label="Loading spinner" type="inline" />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <SearchInput size="sm" value={query} onChange={setQuery} loading={loading} placeholder="Size sm..." />
        <SearchInput size="md" value={query} onChange={setQuery} loading={loading} placeholder="Size md (default)..." />
        <SearchInput size="lg" value={query} onChange={setQuery} loading={loading} placeholder="Size lg..." />
      </div>
      <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        query = &quot;{query || '(empty)'}&quot;
      </div>
    </Card>
  );
}

export const searchInputDemoEntry: ComponentDemoEntry = {
  fileName: 'SearchInputDemo.tsx',
  Demo: SearchInputDemo,
  code: `import { useState } from 'react';
import { SearchInput } from '@/shared/components';

export function SearchInputDemo() {
  const [query, setQuery] = useState('');

  return (
    <SearchInput
      value={query}
      onChange={setQuery}
      placeholder="Search token or address..."
    />
  );
}`,
};
