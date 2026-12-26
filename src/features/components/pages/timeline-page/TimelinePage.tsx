import { useState } from 'react';
import { useToast } from '@/core/contexts/toast.context';
import { Card, TabGroup, Timeline, type TimelineItem } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function TimelineDemo() {
  const { showToast } = useToast();
  const [mode, setMode] = useState<'left' | 'right' | 'alternate'>('left');

  const items: TimelineItem[] = [
    {
      id: 1,
      title: 'Wallet Connected',
      description: 'MetaMask đã liên kết trên mạng BSC Mainnet.',
      time: '09:12',
      badge: 'Done',
      badgeVariant: 'success',
      status: 'success',
    },
    {
      id: 2,
      title: 'Approve USDT',
      description: 'Đang chờ xác nhận hạn mức chi tiêu cho contract.',
      time: '09:14',
      badge: 'In Progress',
      badgeVariant: 'primary',
      status: 'primary',
      active: true,
    },
    {
      id: 3,
      title: 'Swap Confirmed',
      description: 'Chờ block finality và cập nhật số dư ví.',
      time: 'Pending',
      status: 'neutral',
    },
  ];

  const compactItems: TimelineItem[] = [
    { title: 'Block #41820411', time: '2 phút trước', status: 'success' },
    { title: 'Signature Verified', time: '5 phút trước', status: 'info' },
    { title: 'Session Created', time: '12 phút trước', status: 'neutral' },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <Card className="space-y-6 lg:col-span-2">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-extrabold text-slate-800 dark:text-white">
              Luồng giao dịch Web3
            </h3>
            <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Chuyển chế độ hiển thị trái, phải hoặc xen kẽ.
            </p>
          </div>
          <div className="w-fit">
            <TabGroup
              size="sm"
              value={mode}
              onChange={(val) => setMode(val)}
              options={[
                { value: 'left', label: 'Left' },
                { value: 'right', label: 'Right' },
                { value: 'alternate', label: 'Alternate' },
              ]}
            />
          </div>
        </div>

        <Timeline
          items={items}
          mode={mode}
          pending
          pendingText="Đang lắng nghe xác nhận từ blockchain..."
          onItemClick={(item) => showToast(`Selected: ${item.title}`, 'info')}
        />
      </Card>

      <Card className="space-y-5">
        <div>
          <h3 className="text-base font-extrabold text-slate-800 dark:text-white">
            Compact Timeline
          </h3>
          <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Phiên bản thu gọn cho sidebar hoặc activity log.
          </p>
        </div>
        <Timeline items={compactItems} size="sm" />
      </Card>
    </div>
  );
}

export const timelineDemoEntry: ComponentDemoEntry = {
  fileName: 'TimelineDemo.tsx',
  Demo: TimelineDemo,
  code: `import { Timeline } from '@/shared/components';

export function TimelineDemo() {
  return (
    <Timeline
      mode="left"
      pending
      pendingText="Waiting for confirmation..."
      items={[
        { title: 'Wallet Connected', description: 'BSC Mainnet', time: '09:12', status: 'success' },
        { title: 'Approve USDT', description: 'Pending signature', time: '09:14', status: 'primary', active: true },
      ]}
    />
  );
}`,
};
