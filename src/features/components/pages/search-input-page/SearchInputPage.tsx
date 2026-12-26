import { useState } from 'react';
import { Card, SearchInput, Switch } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function SearchInputDemo() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [staticVal, setStaticVal] = useState('0x7a52...2222');

  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Search Sizes, Debounce &amp; States
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Hỗ trợ 3 kích cỡ sm / md / lg, loading spinner, debounceMs + onSearch, clearable và disabled.
          </p>
        </div>
        <Switch checked={loading} onChange={setLoading} label="Loading spinner" type="inline" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <SearchInput
          label="Size sm"
          size="sm"
          value={query}
          onChange={setQuery}
          loading={loading}
          placeholder="Size sm..."
        />
        <SearchInput
          label="Size md (debounce 400ms)"
          size="md"
          value={query}
          onChange={setQuery}
          onSearch={setDebouncedQuery}
          debounceMs={400}
          loading={loading}
          placeholder="Gõ để thử debounce..."
        />
        <SearchInput
          label="Size lg"
          size="lg"
          value={query}
          onChange={setQuery}
          loading={loading}
          placeholder="Size lg..."
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <SearchInput
          label="Không nút xóa (clearable={false})"
          clearable={false}
          value={staticVal}
          onChange={setStaticVal}
        />
        <SearchInput
          label="Disabled State"
          disabled
          value="Chỉ xem"
          onChange={() => {}}
        />
      </div>

      <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        raw = &quot;{query || '(empty)'}&quot; | debounced (onSearch) = &quot;{debouncedQuery || '(empty)'}&quot;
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
  const [debounced, setDebounced] = useState('');

  return (
    <SearchInput
      label="Tìm kiếm token"
      value={query}
      onChange={setQuery}
      onSearch={setDebounced}
      debounceMs={400}
      placeholder="Search token or address..."
    />
  );
}`,
};
