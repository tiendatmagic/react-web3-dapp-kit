import { useState } from 'react';
import { Card, Switch } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function SwitchDemo() {
  const [notifications, setNotifications] = useState(true);
  const [testnet, setTestnet] = useState(false);
  const [inlineVal, setInlineVal] = useState(true);
  const [bareVal, setBareVal] = useState(false);

  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Switch Modes (Full, Inline, Compact &amp; Disabled)
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Hai bố cục full (dạng hàng cài đặt kèm mô tả) và inline gọn nhẹ, kể cả không có label.
        </p>
      </div>

      <div className="space-y-3">
        <Switch
          type="full"
          checked={notifications}
          onChange={setNotifications}
          label="Thông báo giao dịch"
          description="Hiển thị toast ngay khi giao dịch được xác nhận trên chuỗi."
        />
        <Switch
          type="full"
          checked={testnet}
          onChange={setTestnet}
          label="Bật mạng thử nghiệm"
          description="Hiển thị BSC Testnet, Arbitrum Sepolia và Avalanche Fuji."
        />
      </div>

      <div className="flex flex-wrap items-center gap-6 pt-1">
        <Switch type="inline" checked={inlineVal} onChange={setInlineVal} label="Inline Toggle" />
        <div className="flex items-center gap-2">
          <Switch type="inline" checked={bareVal} onChange={setBareVal} />
          <span className="text-xs font-semibold text-slate-500">Không label ({bareVal ? 'ON' : 'OFF'})</span>
        </div>
        <Switch type="inline" checked={false} disabled onChange={() => {}} label="Disabled (Off)" />
        <Switch type="inline" checked disabled onChange={() => {}} label="Disabled (On)" />
      </div>
    </Card>
  );
}

export const switchDemoEntry: ComponentDemoEntry = {
  fileName: 'SwitchDemo.tsx',
  Demo: SwitchDemo,
  code: `import { useState } from 'react';
import { Switch } from '@/shared/components';

export function SwitchDemo() {
  const [enabled, setEnabled] = useState(true);

  return (
    <Switch
      type="full"
      checked={enabled}
      onChange={setEnabled}
      label="Thông báo giao dịch"
      description="Hiển thị toast khi hoàn tất."
    />
  );
}`,
};
