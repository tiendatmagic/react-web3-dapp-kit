import { useState } from 'react';
import { Bell, Shield, Wallet } from 'lucide-react';
import { Badge, Card, TabGroup } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function TabGroupDemo() {
  const [tab1, setTab1] = useState('wallet');
  const [tab2, setTab2] = useState('md');
  const [tab3, setTab3] = useState('overview');

  return (
    <div className="space-y-6">
      <Card className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Icons, Badges &amp; Status Dot (dotClass)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Hiển thị icon, badge đếm số lượng, chấm trạng thái dotClass và tab dạng liên kết (href).
            </p>
          </div>
          <Badge variant="primary" size="sm">active = {tab1}</Badge>
        </div>

        <TabGroup
          value={tab1}
          onChange={setTab1}
          buttonClassName="font-bold"
          options={[
            { value: 'wallet', label: 'Ví', icon: <Wallet className="h-4 w-4" />, dotClass: 'bg-emerald-500' },
            { value: 'security', label: 'Bảo mật', icon: <Shield className="h-4 w-4" /> },
            { value: 'alerts', label: 'Thông báo', icon: <Bell className="h-4 w-4" />, badge: 4 },
            { value: 'docs', label: 'Docs ↗', href: 'https://thirdweb.com' },
          ]}
        />
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            3 Kích cỡ (sm / md / lg)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Nhấn chọn từng kích cỡ để xem pill trượt mượt mà ở mỗi cấp độ.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <TabGroup
              key={size}
              size={size}
              value={tab2}
              onChange={setTab2}
              options={[
                { value: 'sm', label: 'Small' },
                { value: 'md', label: 'Medium' },
                { value: 'lg', label: 'Large' },
              ]}
            />
          ))}
        </div>
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Full Width (flex)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Chia đều chiều ngang cho các tab trong hộp thoại hoặc thẻ tóm tắt.
          </p>
        </div>

        <TabGroup
          flex
          value={tab3}
          onChange={setTab3}
          options={[
            { value: 'overview', label: 'Tổng quan' },
            { value: 'tokens', label: 'Token' },
            { value: 'history', label: 'Lịch sử' },
          ]}
        />
      </Card>
    </div>
  );
}

export const tabGroupDemoEntry: ComponentDemoEntry = {
  fileName: 'TabGroupDemo.tsx',
  Demo: TabGroupDemo,
  code: `import { useState } from 'react';
import { Bell, Wallet } from 'lucide-react';
import { TabGroup } from '@/shared/components';

export function TabGroupDemo() {
  const [tab, setTab] = useState('wallet');

  return (
    <TabGroup
      value={tab}
      onChange={setTab}
      options={[
        { value: 'wallet', label: 'Ví', icon: <Wallet className="h-4 w-4" />, dotClass: 'bg-emerald-500' },
        { value: 'alerts', label: 'Thông báo', icon: <Bell className="h-4 w-4" />, badge: 4 },
      ]}
    />
  );
}`,
};
