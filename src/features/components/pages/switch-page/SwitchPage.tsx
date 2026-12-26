import { useState } from 'react';
import { Card, Switch } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function SwitchDemo() {
  const [autoSwitch, setAutoSwitch] = useState(true);
  const [txAlerts, setTxAlerts] = useState(true);
  const [compact, setCompact] = useState(false);

  return (
    <Card className="max-w-lg space-y-4">
      <Switch
        checked={autoSwitch}
        onChange={setAutoSwitch}
        type="full"
        label="Tự động chuyển mạng"
        description="Gợi ý chuyển sang đúng chain trước khi gửi giao dịch."
      />
      <Switch
        checked={txAlerts}
        onChange={setTxAlerts}
        type="full"
        label="Thông báo giao dịch"
        description="Hiển thị toast ngay khi nhận txHash và xác nhận on-chain."
      />
      <div className="flex flex-wrap items-center gap-6 border-t border-slate-100 pt-3 dark:border-slate-800/60">
        <Switch checked={compact} onChange={setCompact} type="inline" label="Inline Switch" />
        <Switch checked={false} disabled onChange={() => {}} type="inline" label="Disabled" />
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
      checked={enabled}
      onChange={setEnabled}
      type="full"
      label="Auto Switch Network"
      description="Prompt before sending a transaction on the wrong chain."
    />
  );
}`,
};
