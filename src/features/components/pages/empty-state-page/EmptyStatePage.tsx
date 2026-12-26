import { Layers, ShieldCheck } from 'lucide-react';
import { useToast } from '@/core/contexts/toast.context';
import { Button, Card, EmptyState } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function EmptyStateDemo() {
  const { showToast } = useToast();
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <Card>
        <EmptyState
          icon={<ShieldCheck className="h-6 w-6" strokeWidth={2} />}
          title="Chưa có giao dịch nào"
          description="Kết nối ví hoặc chuyển mạng để xem lịch sử hoạt động."
        >
          <Button variant="secondary" size="sm" onClick={() => showToast('Đang tải dữ liệu...', 'info')}>
            Tải lại
          </Button>
        </EmptyState>
      </Card>
      <Card>
        <EmptyState
          size="sm"
          icon={<Layers className="h-5 w-5" strokeWidth={2} />}
          title="Danh sách trống (Compact)"
          description="Biến thể nhỏ gọn dùng trong modal hoặc drawer."
        />
      </Card>
    </div>
  );
}

export const emptyStateDemoEntry: ComponentDemoEntry = {
  fileName: 'EmptyStateDemo.tsx',
  Demo: EmptyStateDemo,
  code: `import { ShieldCheck } from 'lucide-react';
import { Button, EmptyState } from '@/shared/components';

export function EmptyStateDemo() {
  return (
    <EmptyState
      icon={<ShieldCheck className="h-6 w-6" />}
      title="No Transactions Found"
      description="Connect your wallet to load activity."
    >
      <Button variant="secondary" size="sm">Reload</Button>
    </EmptyState>
  );
}`,
};
