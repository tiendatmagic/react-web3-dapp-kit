import { useState } from 'react';
import { Autocomplete, Card, type AutocompleteOption } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function AutocompleteDemo() {
  const [value, setValue] = useState('');
  const options: AutocompleteOption[] = [
    { value: 'bnb', label: 'BNB', subtitle: 'BNB Smart Chain', badge: 'BEP-20' },
    { value: 'eth', label: 'ETH', subtitle: 'Ethereum / Arbitrum', badge: 'ERC-20' },
    { value: 'avax', label: 'AVAX', subtitle: 'Avalanche C-Chain', badge: 'ARC-20' },
    { value: 'usdt', label: 'USDT', subtitle: 'Tether USD', badge: 'Stable' },
    { value: 'usdc', label: 'USDC', subtitle: 'USD Coin', badge: 'Stable' },
  ];
  return (
    <Card className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Autocomplete
          label="Token Lookup"
          placeholder="Nhập BNB, ETH, USDT..."
          options={options}
          value={value}
          onChange={setValue}
        />
        <Autocomplete
          label="Disabled"
          disabled
          placeholder="Không khả dụng"
          options={options}
          value="BNB"
          onChange={() => {}}
        />
      </div>
      <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        selected = &quot;{value || '(none)'}&quot;
      </div>
    </Card>
  );
}

export const autocompleteDemoEntry: ComponentDemoEntry = {
  fileName: 'AutocompleteDemo.tsx',
  Demo: AutocompleteDemo,
  code: `import { useState } from 'react';
import { Autocomplete } from '@/shared/components';

export function AutocompleteDemo() {
  const [value, setValue] = useState('');

  return (
    <Autocomplete
      label="Token Lookup"
      value={value}
      onChange={setValue}
      options={[
        { value: 'bnb', label: 'BNB', subtitle: 'BNB Smart Chain', badge: 'BEP-20' },
        { value: 'eth', label: 'ETH', subtitle: 'Ethereum', badge: 'ERC-20' },
      ]}
    />
  );
}`,
};
