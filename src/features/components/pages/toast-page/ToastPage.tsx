import { useToast } from '@/core/contexts/toast.context';
import { Button, Card } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function ToastDemo() {
  const { showToast } = useToast();
  return (
    <Card className="space-y-4">
      <div className="space-y-1">
        <span className="form-label">Loại thông báo nhanh (Toast)</span>
        <div className="flex flex-wrap gap-2.5 pt-1">
          <Button variant="primary" onClick={() => showToast('Giao dịch đã được xác nhận!', 'success')}>
            Success Toast
          </Button>
          <Button variant="outline" onClick={() => showToast('Đang đồng bộ block mới nhất...', 'info')}>
            Info Toast
          </Button>
          <Button variant="secondary" onClick={() => showToast('Phí gas đang tăng cao', 'warning')}>
            Warning Toast
          </Button>
          <Button variant="danger" onClick={() => showToast('Người dùng đã từ chối yêu cầu', 'error')}>
            Error Toast
          </Button>
        </div>
      </div>

      <div className="space-y-1 pt-2">
        <span className="form-label">Toast giao dịch kèm Tx Hash</span>
        <div className="pt-1">
          <Button
            variant="outline"
            onClick={() =>
              showToast('Đã gửi giao dịch chuyển 100 USDT', 'info', undefined, {
                txHash: '0x8a4f92c1e6b3d4a5f7890123456789abcdef0123456789abcdef0123456792c1',
                explorerUrl: 'https://bscscan.com',
                explorerLabel: 'BscScan',
              })
            }
          >
            Trigger Tx Toast
          </Button>
        </div>
      </div>
    </Card>
  );
}

export const toastDemoEntry: ComponentDemoEntry = {
  fileName: 'ToastDemo.tsx',
  Demo: ToastDemo,
  code: `import { useToast } from '@/core/contexts/toast.context';
import { Button } from '@/shared/components';

export function ToastDemo() {
  const { showToast } = useToast();

  return (
    <Button onClick={() => showToast('Transaction confirmed!', 'success')}>
      Show Toast
    </Button>
  );
}`,
};
