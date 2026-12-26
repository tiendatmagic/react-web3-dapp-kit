import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Clock, ShieldX } from 'lucide-react';
import { useToast } from '@/core/contexts/toast.context';
import {
  ButtonGroup,
  Card,
  Switch,
  Timeline,
  type TimelineItem,
} from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function TimelineDemo() {
  const { showToast } = useToast();
  const [mode, setMode] = useState<'left' | 'right' | 'alternate'>('left');
  const [pending, setPending] = useState(true);

  const txItems: TimelineItem[] = [
    {
      id: 1,
      title: 'Khởi tạo lệnh Swap',
      description: 'Người dùng phê duyệt 1.5 BNB → USDT trên PancakeSwap.',
      time: '14:02:10',
      meta: 'Block #41892011',
      badge: 'Approved',
      badgeVariant: 'success',
      status: 'success',
      icon: <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.2} />,
    },
    {
      id: 2,
      title: 'Độ trượt giá tăng nhẹ',
      description: 'Tỷ giá thay đổi +0.4% so với ước lượng ban đầu.',
      time: '14:02:14',
      meta: 'Gas: 3 Gwei',
      badge: 'Warning',
      badgeVariant: 'warning',
      status: 'warning',
      icon: <AlertTriangle className="h-3.5 w-3.5" strokeWidth={2.2} />,
    },
    {
      id: 3,
      title: 'Chờ xác nhận khối',
      description: 'Đang phát giao dịch tới pool RPC dự phòng.',
      time: '14:02:18',
      badge: 'Confirming',
      badgeVariant: 'primary',
      status: 'primary',
      active: true,
      icon: <Clock className="h-3.5 w-3.5" strokeWidth={2.2} />,
    },
    {
      id: 4,
      title: 'Thử lại node phụ (ví dụ lỗi)',
      description: 'Timeout từ node #2, tự động chuyển sang node #3.',
      time: '14:02:20',
      badge: 'Retry',
      badgeVariant: 'danger',
      status: 'danger',
      icon: <ShieldX className="h-3.5 w-3.5" strokeWidth={2.2} />,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <Card className="space-y-5 lg:col-span-2">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Web3 Transaction Timeline
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Đủ 3 mode (left/right/alternate), icon, meta, status warning/danger, toggle pending và onItemClick.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonGroup
              size="sm"
              options={[
                { label: 'Left', value: 'left' },
                { label: 'Right', value: 'right' },
                { label: 'Alternate', value: 'alternate' },
              ]}
              value={mode}
              onChange={(val) =>
                setMode(String(Array.isArray(val) ? val[0] : val) as 'left' | 'right' | 'alternate')
              }
            />
            <Switch type="inline" checked={pending} onChange={setPending} label="pending" />
          </div>
        </div>

        <Timeline
          items={txItems}
          mode={mode}
          pending={pending}
          pendingText="Đang chờ khối tiếp theo..."
          onItemClick={(item) => showToast(`Đã chọn bước: ${item.title}`, 'info')}
        />
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Compact Size (size=&quot;sm&quot;)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Phù hợp hiển thị nhật ký hoạt động trong sidebar hoặc drawer.
          </p>
        </div>

        <Timeline
          size="sm"
          items={[
            { id: 'c1', title: 'Kết nối ví', time: '09:10', status: 'success' },
            { id: 'c2', title: 'Chuyển sang Arbitrum', time: '09:12', status: 'info' },
            { id: 'c3', title: 'Ký thông điệp EIP-712', time: '09:15', status: 'primary', active: true },
          ]}
        />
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
      pendingText="Đang xử lý..."
      items={[
        { id: 1, title: 'Khởi tạo', description: 'Tạo lệnh Swap.', time: '14:02', status: 'success' },
        { id: 2, title: 'Xác nhận', description: 'Chờ khối mới.', time: '14:03', status: 'primary', active: true },
      ]}
    />
  );
}`,
};
