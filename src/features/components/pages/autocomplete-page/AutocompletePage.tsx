import { useEffect, useRef, useState } from 'react';
import { Coins, Globe, Layers, Shield, Wallet } from 'lucide-react';
import { Autocomplete, Card, type AutocompleteOption } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

const LOCAL_OPTIONS: AutocompleteOption[] = [
  {
    value: 'bnb',
    label: 'BNB',
    subtitle: 'BNB Smart Chain',
    badge: 'BEP-20',
    meta: '$612.40',
    icon: <Coins className="h-4 w-4 text-amber-500" strokeWidth={2} />,
  },
  {
    value: 'eth',
    label: 'ETH',
    subtitle: 'Ethereum / Arbitrum',
    badge: 'ERC-20',
    meta: '$3,420.15',
    icon: <Layers className="h-4 w-4 text-sky-500" strokeWidth={2} />,
  },
  {
    value: 'avax',
    label: 'AVAX',
    subtitle: 'Avalanche C-Chain',
    badge: 'ARC-20',
    meta: '$38.90',
    icon: <Globe className="h-4 w-4 text-rose-500" strokeWidth={2} />,
  },
  {
    value: 'usdt',
    label: 'USDT',
    subtitle: 'Tether USD',
    badge: 'Stable',
    meta: '$1.00',
    icon: <Shield className="h-4 w-4 text-emerald-500" strokeWidth={2} />,
  },
  {
    value: 'usdc',
    label: 'USDC',
    subtitle: 'USD Coin (Tạm khóa)',
    badge: 'Locked',
    meta: '$1.00',
    disabled: true,
    icon: <Wallet className="h-4 w-4 text-slate-400" strokeWidth={2} />,
  },
];

const REMOTE_DIRECTORY: AutocompleteOption[] = [
  { value: 'vitalik.eth', label: 'vitalik.eth', subtitle: '0xd8dA...6045', meta: 'ENS', badge: 'Verified' },
  { value: 'treasury.eth', label: 'treasury.eth', subtitle: '0x7a52...2222', meta: 'Multisig', badge: 'DAO' },
  { value: 'pancake.bnb', label: 'pancake.bnb', subtitle: '0x10ED...024E', meta: 'Router', badge: 'DEX' },
  { value: 'aave.eth', label: 'aave.eth', subtitle: '0x7d27...D356', meta: 'Pool V3', badge: 'DeFi' },
  { value: 'uniswap.eth', label: 'uniswap.eth', subtitle: '0xE592...1564', meta: 'Swap', badge: 'DEX' },
];

function AutocompleteDemo() {
  const [localVal, setLocalVal] = useState('');
  const [selectedLocal, setSelectedLocal] = useState<AutocompleteOption | null>(null);

  const [asyncQuery, setAsyncQuery] = useState('');
  const [asyncResults, setAsyncResults] = useState<AutocompleteOption[]>([]);
  const [asyncLoading, setAsyncLoading] = useState(false);
  const [selectedAsync, setSelectedAsync] = useState<AutocompleteOption | null>(null);
  const timerRef = useRef<number | null>(null);

  const [errorVal, setErrorVal] = useState('INVALID');

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function handleAsyncChange(next: string) {
    setAsyncQuery(next);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (next.trim().length < 2) {
      setAsyncResults([]);
      setAsyncLoading(false);
      return;
    }
    setAsyncLoading(true);
    timerRef.current = window.setTimeout(() => {
      const q = next.trim().toLowerCase();
      setAsyncResults(
        REMOTE_DIRECTORY.filter(
          (item) =>
            item.label.toLowerCase().includes(q) ||
            (item.subtitle?.toLowerCase().includes(q) ?? false),
        ),
      );
      setAsyncLoading(false);
    }, 550);
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Local Filter (Icon, Badge, Meta &amp; Disabled)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Lọc dữ liệu trực tiếp ở client (filterLocally=&#123;true&#125;) kèm onSelect và tùy chọn bị khóa.
          </p>
        </div>

        <Autocomplete
          label="Token Lookup"
          placeholder="Nhập BNB, ETH, AVAX, USDT..."
          options={LOCAL_OPTIONS}
          value={localVal}
          onChange={(val) => {
            setLocalVal(val);
            if (!val) setSelectedLocal(null);
          }}
          onSelect={setSelectedLocal}
          clearable
        />

        <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
          value = &quot;{localVal || '(none)'}&quot;
          {selectedLocal ? ` | onSelect = ${selectedLocal.label} (${selectedLocal.meta ?? '-'})` : ''}
        </div>

        <Autocomplete
          label="Disabled State"
          disabled
          placeholder="Không khả dụng"
          options={LOCAL_OPTIONS}
          value="BNB"
          onChange={() => {}}
        />
      </Card>

      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Async / Remote Search &amp; Error State
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Tắt lọc nội bộ (filterLocally=&#123;false&#125;), chờ tối thiểu 2 ký tự (minChars=&#123;2&#125;) và giả lập loading API.
          </p>
        </div>

        <Autocomplete
          label="Tra cứu ENS / Địa chỉ (min 2 ký tự)"
          placeholder="Gõ eth, bnb, vitalik, pancake..."
          filterLocally={false}
          minChars={2}
          loading={asyncLoading}
          options={asyncResults}
          value={asyncQuery}
          onChange={handleAsyncChange}
          onSelect={setSelectedAsync}
        />

        <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
          {selectedAsync
            ? `selected = ${selectedAsync.label} | meta = ${selectedAsync.meta} | addr = ${selectedAsync.subtitle}`
            : 'Nhập tối thiểu 2 ký tự để mô phỏng tìm kiếm từ server...'}
        </div>

        <Autocomplete
          label="Không nút xóa (clearable={false}) & Lỗi"
          clearable={false}
          options={LOCAL_OPTIONS}
          value={errorVal}
          onChange={setErrorVal}
          error="Token không tồn tại trên mạng hiện tại."
        />
      </Card>
    </div>
  );
}

export const autocompleteDemoEntry: ComponentDemoEntry = {
  fileName: 'AutocompleteDemo.tsx',
  Demo: AutocompleteDemo,
  code: `import { useState } from 'react';
import { Autocomplete, type AutocompleteOption } from '@/shared/components';

export function AutocompleteDemo() {
  const [value, setValue] = useState('');
  const options: AutocompleteOption[] = [
    { value: 'bnb', label: 'BNB', subtitle: 'BNB Smart Chain', badge: 'BEP-20', meta: '$612.40' },
    { value: 'eth', label: 'ETH', subtitle: 'Ethereum', badge: 'ERC-20', meta: '$3,420.15' },
  ];

  return (
    <Autocomplete
      label="Token Lookup"
      value={value}
      onChange={setValue}
      onSelect={(opt) => console.log(opt)}
      options={options}
      minChars={0}
      clearable
    />
  );
}`,
};
