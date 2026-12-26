import { useState } from 'react';
import { Bell, RotateCcw } from 'lucide-react';
import { Alert, Button, Card } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function AlertDemo() {
  const [resetKey, setResetKey] = useState(0);
  const [closedCount, setClosedCount] = useState(0);
  const handleDismiss = () => setClosedCount((prev) => prev + 1);

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
            <Bell className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
            Inline Alerts (Soft · Accent · Bordered)
          </h4>
          <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">
            Nhấn nút đóng trên từng thông báo để kiểm tra hiệu ứng thu gọn.
          </p>
        </div>
        {closedCount > 0 && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setResetKey((k) => k + 1);
              setClosedCount(0);
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.2} />
            Khôi phục ({closedCount})
          </Button>
        )}
      </div>

      <div key={resetKey} className="space-y-3">
        <Alert type="info" variant="soft" title="Thông tin mạng lưới" dismissible onClose={handleDismiss}>
          Bạn đang xem dữ liệu mẫu ở chế độ trình diễn giao diện.
        </Alert>
        <Alert type="success" variant="accent" title="Giao dịch hoàn tất" dismissible onClose={handleDismiss}>
          Giao dịch đã được xác nhận on-chain với 3 block confirmations.
        </Alert>
        <Alert type="warning" variant="bordered" title="Lưu ý chuyển mạng" dismissible onClose={handleDismiss}>
          Hãy kiểm tra đúng mạng BSC Mainnet trước khi tương tác contract sản xuất.
        </Alert>
        <Alert type="error" variant="accent" title="Giao dịch thất bại" dismissible onClose={handleDismiss}>
          Số dư token gốc không đủ để thanh toán phí gas.
        </Alert>
      </div>
    </Card>
  );
}

export const alertDemoEntry: ComponentDemoEntry = {
  fileName: 'AlertDemo.tsx',
  Demo: AlertDemo,
  code: `import { Alert } from '@/shared/components';

export function AlertDemo() {
  return (
    <div className="space-y-3">
      <Alert type="info" variant="soft" title="Information" dismissible>
        General hint message.
      </Alert>
      <Alert type="success" variant="accent" title="Confirmed" dismissible>
        Transaction confirmed on-chain.
      </Alert>
      <Alert type="warning" variant="bordered" title="Warning">
        Switch to the correct EVM network.
      </Alert>
    </div>
  );
}`,
};
