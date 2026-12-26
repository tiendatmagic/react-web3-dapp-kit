import { useState } from 'react';
import { Card, Select } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

const LONG_NETWORK_OPTIONS = [
  { label: 'BNB Smart Chain (56)', value: 'bsc' },
  { label: 'Ethereum Mainnet (1)', value: 'eth' },
  { label: 'Arbitrum One (42161)', value: 'arb' },
  { label: 'Avalanche C-Chain (43114)', value: 'avax' },
  { label: 'Optimism (10)', value: 'op' },
  { label: 'Polygon PoS (137)', value: 'pol' },
  { label: 'Base (8453)', value: 'base' },
  { label: 'zkSync Era (324)', value: 'zksync' },
  { label: 'Linea (59144)', value: 'linea' },
  { label: 'Fantom Opera (250, tạm bảo trì)', value: 'ftm', disabled: true },
  { label: 'BSC Testnet (97)', value: 'bsc-test' },
  { label: 'Arbitrum Sepolia (421614)', value: 'arb-sep' },
];

function SelectDemo() {
  const [single, setSingle] = useState('bsc');
  const [multi, setMulti] = useState<string[]>(['usdt', 'bnb']);
  const [topVal, setTopVal] = useState('eth');

  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Select Variants, Search &amp; Placement
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Danh sách dài 12 mạng có cuộn + tìm kiếm, option.disabled, multi-select kèm showSearch, placement=&quot;top&quot; và menuMinWidth.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Select
          label="Single Select (12 mạng)"
          placeholder="Chọn mạng EVM..."
          options={LONG_NETWORK_OPTIONS}
          value={single}
          onChange={(val) => setSingle(String(val))}
          showSearch
          menuMinWidth={280}
        />
        <Select
          label="Multi Select + Search"
          placeholder="Chọn nhiều token..."
          multiple
          showSearch
          options={[
            { label: 'USDT', value: 'usdt' },
            { label: 'USDC', value: 'usdc' },
            { label: 'BNB', value: 'bnb' },
            { label: 'WETH', value: 'weth' },
            { label: 'WAVAX', value: 'wavax' },
            { label: 'DAI (Tạm khóa)', value: 'dai', disabled: true },
          ]}
          value={multi}
          onChange={(val) => setMulti(Array.isArray(val) ? val.map(String) : [])}
        />
        <Select
          label='Placement "top"'
          placement="top"
          options={[
            { label: 'Ethereum (1)', value: 'eth' },
            { label: 'BNB Chain (56)', value: 'bsc' },
            { label: 'Arbitrum (42161)', value: 'arb' },
          ]}
          value={topVal}
          onChange={(val) => setTopVal(String(val))}
        />
        <Select
          label="Disabled State"
          disabled
          options={[{ label: 'Locked Network', value: 'locked' }]}
          value="locked"
          onChange={() => {}}
        />
      </div>

      <div className="space-y-0.5 rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        <div>single = &quot;{single}&quot; | top = &quot;{topVal}&quot;</div>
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
  const [tokens, setTokens] = useState(['usdt', 'bnb']);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Select
        label="Network"
        showSearch
        menuMinWidth={260}
        options={[
          { label: 'BSC Mainnet (56)', value: 'bsc' },
          { label: 'Ethereum (1)', value: 'eth' },
          { label: 'Fantom (Locked)', value: 'ftm', disabled: true },
        ]}
        value={chain}
        onChange={(val) => setChain(String(val))}
      />
      <Select
        label="Tokens"
        multiple
        showSearch
        options={[
          { label: 'USDT', value: 'usdt' },
          { label: 'BNB', value: 'bnb' },
          { label: 'WETH', value: 'weth' },
        ]}
        value={tokens}
        onChange={(val) => setTokens(Array.isArray(val) ? val.map(String) : [])}
      />
    </div>
  );
}`,
};
