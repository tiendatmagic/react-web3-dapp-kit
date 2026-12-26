import { useState } from 'react';
import { Card, ChipInput } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function ChipInputDemo() {
  const [chips, setChips] = useState<string[]>(['BNB Smart Chain', 'Arbitrum One']);
  return (
    <Card className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ChipInput
          label="Allowed Networks (Max 4)"
          value={chips}
          onChange={setChips}
          maxTags={4}
          suggestions={[
            { value: 'Ethereum', label: 'Ethereum', subtitle: 'Chain ID: 1', badge: 'Mainnet' },
            { value: 'Avalanche', label: 'Avalanche', subtitle: 'Chain ID: 43114', badge: 'Mainnet' },
            { value: 'BSC Testnet', label: 'BSC Testnet', subtitle: 'Chain ID: 97', badge: 'Testnet' },
          ]}
        />
        <ChipInput
          label="Disabled"
          disabled
          value={['BSC Mainnet', 'Ethereum']}
          onChange={() => {}}
        />
      </div>
      <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        count = {chips.length} / 4 | chips = [{chips.map((c) => `"${c}"`).join(', ')}]
      </div>
    </Card>
  );
}

export const chipInputDemoEntry: ComponentDemoEntry = {
  fileName: 'ChipInputDemo.tsx',
  Demo: ChipInputDemo,
  code: `import { useState } from 'react';
import { ChipInput } from '@/shared/components';

export function ChipInputDemo() {
  const [chips, setChips] = useState(['BNB Smart Chain', 'Arbitrum One']);

  return (
    <ChipInput
      label="Allowed Networks"
      value={chips}
      onChange={setChips}
      maxTags={4}
      suggestions={['Ethereum', 'Avalanche', 'BSC Testnet']}
    />
  );
}`,
};
