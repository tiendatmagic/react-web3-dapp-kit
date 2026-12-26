import { useState } from 'react';
import { Globe, Layers, ShieldCheck, Zap } from 'lucide-react';
import { Card, ChipInput, Switch } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ChipInputDemo() {
  const [basicTags, setBasicTags] = useState<string[]>(['DeFi', 'Web3', 'React']);
  const [allowDuplicates, setAllowDuplicates] = useState(false);

  const [emails, setEmails] = useState<string[]>(['dev@example.com']);
  const [emailError, setEmailError] = useState('');

  const [networks, setNetworks] = useState<string[]>(['BNB Smart Chain', 'Arbitrum One']);
  const [limitedTags, setLimitedTags] = useState<string[]>(['Swap', 'Bridge']);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Basic Tags &amp; Duplicates
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Nhập tự do và nhấn Enter hoặc dấu phẩy để tạo thẻ mới; bật/tắt allowDuplicates.
          </p>
        </div>

        <ChipInput
          label="Project Tags"
          placeholder="Nhập thẻ và nhấn Enter..."
          value={basicTags}
          onChange={setBasicTags}
          allowDuplicates={allowDuplicates}
        />

        <Switch
          type="inline"
          checked={allowDuplicates}
          onChange={setAllowDuplicates}
          label="Cho phép thẻ trùng lặp (allowDuplicates)"
        />
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Email Validation (validate &amp; error)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Kiểm tra định dạng email bằng prop validate và hiển thị lỗi khi nhập sai.
          </p>
        </div>

        <ChipInput
          label="Danh sách email nhận cảnh báo"
          placeholder="Ví dụ: ops@domain.com"
          value={emails}
          onChange={(next) => {
            setEmails(next);
            setEmailError('');
          }}
          validate={(tag) => {
            const ok = EMAIL_RE.test(tag);
            setEmailError(ok ? '' : `"${tag}" không đúng định dạng email.`);
            return ok;
          }}
          error={emailError}
        />

        <div className="rounded-lg bg-slate-100 px-3 py-2 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
          valid emails = {emails.length}
        </div>
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Autocomplete Only (allowCustom=&#123;false&#125;)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Chỉ cho phép chọn từ danh sách gợi ý có icon, subtitle và badge.
          </p>
        </div>

        <ChipInput
          label="Mạng EVM được phép"
          placeholder="Chọn mạng từ gợi ý..."
          allowCustom={false}
          value={networks}
          onChange={setNetworks}
          suggestions={[
            {
              value: 'Ethereum',
              label: 'Ethereum',
              subtitle: 'Chain ID: 1',
              badge: 'Mainnet',
              icon: <Layers className="h-3.5 w-3.5 text-sky-500" strokeWidth={2} />,
            },
            {
              value: 'Avalanche',
              label: 'Avalanche',
              subtitle: 'Chain ID: 43114',
              badge: 'Mainnet',
              icon: <Globe className="h-3.5 w-3.5 text-rose-500" strokeWidth={2} />,
            },
            {
              value: 'Optimism',
              label: 'Optimism',
              subtitle: 'Chain ID: 10',
              badge: 'L2',
              icon: <Zap className="h-3.5 w-3.5 text-red-500" strokeWidth={2} />,
            },
            {
              value: 'BSC Testnet',
              label: 'BSC Testnet',
              subtitle: 'Chain ID: 97',
              badge: 'Testnet',
              icon: <ShieldCheck className="h-3.5 w-3.5 text-amber-500" strokeWidth={2} />,
            },
          ]}
        />
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Giới hạn maxTags &amp; Disabled
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Giới hạn tối đa 3 thẻ cho phép và minh họa trạng thái vô hiệu hóa.
          </p>
        </div>

        <ChipInput
          label="Tính năng ưu tiên (tối đa 3)"
          placeholder={limitedTags.length >= 3 ? 'Đã đạt giới hạn 3 thẻ' : 'Thêm tính năng...'}
          value={limitedTags}
          onChange={setLimitedTags}
          maxTags={3}
        />

        <p className="font-mono text-xs text-slate-400">
          count = {limitedTags.length} / 3
        </p>

        <ChipInput
          label="Disabled State"
          disabled
          value={['BSC Mainnet', 'Ethereum']}
          onChange={() => {}}
        />
      </Card>
    </div>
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
      allowCustom={false}
      suggestions={[
        { value: 'Ethereum', label: 'Ethereum', subtitle: 'Chain ID: 1', badge: 'Mainnet' },
        { value: 'Avalanche', label: 'Avalanche', subtitle: 'Chain ID: 43114', badge: 'Mainnet' },
      ]}
    />
  );
}`,
};
