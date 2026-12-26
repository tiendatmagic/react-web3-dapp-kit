import { useState } from 'react';
import { Card, Select } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function SelectDemo() {
  const [single, setSingle] = useState('bsc');
  const [multi, setMulti] = useState<string[]>(['usdt', 'bnb']);
  return (
    <Card className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Select
          label="Single Select (Search)"
          options={[
            { label: 'BSC Mainnet (56)', value: 'bsc' },
            { label: 'Ethereum (1)', value: 'eth' },
            { label: 'Arbitrum One (42161)', value: 'arb' },
            { label: 'Avalanche C-Chain (43114)', value: 'avax' },
          ]}
          value={single}
          onChange={(val) => setSingle(String(val))}
          showSearch
        />
        <Select
          label="Multi Select"
          multiple
          options={[
            { label: 'USDT', value: 'usdt' },
            { label: 'USDC', value: 'usdc' },
            { label: 'BNB', value: 'bnb' },
            { label: 'WETH', value: 'weth' },
          ]}
          value={multi}
          onChange={(val) => setMulti(Array.isArray(val) ? val.map(String) : [])}
        />
        <Select
          label="Disabled"
          disabled
          options={[{ label: 'Locked Network', value: 'locked' }]}
          value="locked"
          onChange={() => {}}
        />
      </div>
      <div className="space-y-0.5 rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        <div>single = &quot;{single}&quot;</div>
        <div>multi = [{multi.map((v) => `"${v}"`).join(', ')}]</div>
      </div>
    </Card>
  );
}

export const selectDemoEntry: ComponentDemoEntry = {
  fileName: 'SelectDemo.tsx',
  Demo: SelectDemo,
  code: `import { useState } from 'react';
import { Select } from '@/shared/components';

export function SelectDemo() {
  const [chain, setChain] = useState('bsc');

  return (
    <Select
      label="Network"
      showSearch
      options={[
        { label: 'BSC Mainnet (56)', value: 'bsc' },
        { label: 'Ethereum (1)', value: 'eth' },
        { label: 'Arbitrum One (42161)', value: 'arb' },
      ]}
      value={chain}
      onChange={(val) => setChain(String(val))}
    />
  );
}`,
};
