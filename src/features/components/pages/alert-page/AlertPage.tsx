import { useState } from 'react';
import { RefreshCw, ShieldAlert } from 'lucide-react';
import { Alert, Button, Card } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function AlertDemo() {
  const [resetKey, setResetKey] = useState(0);
  const [closedCount, setClosedCount] = useState(0);

  return (
    <div className="space-y-6">
      <Card className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Dismissible Alerts (4 Types &amp; 3 Variants)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Nhấn nút X để kiểm thử hiệu ứng thu gọn mượt mà; nhấn Khôi phục để hiện lại toàn bộ.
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
              <RefreshCw className="h-3.5 w-3.5" strokeWidth={2} />
              Khôi phục ({closedCount})
            </Button>
          )}
        </div>

        <div key={resetKey} className="space-y-3">
          <Alert
            type="info"
            variant="soft"
            title="Thông tin (soft)"
            message="Phiên bản mới đã hỗ trợ 7 mạng EVM với cơ chế RPC Fallback tự động."
            dismissible
            onClose={() => setClosedCount((c) => c + 1)}
          />
          <Alert
            type="success"
            variant="bordered"
            title="Thành công (bordered)"
            message="Giao dịch Swap đã được xác nhận trên mạng BNB Smart Chain."
            dismissible
            onClose={() => setClosedCount((c) => c + 1)}
          />
          <Alert
            type="warning"
            variant="accent"
            title="Cảnh báo (accent)"
            message="Phí gas đang cao hơn mức trung bình 30%. Vui lòng kiểm tra trước khi ký."
            dismissible
            onClose={() => setClosedCount((c) => c + 1)}
          />
          <Alert
            type="error"
            variant="soft"
            title="Lỗi (soft)"
            message="Không thể ước lượng gas do số dư tài khoản không đủ."
            dismissible
            onClose={() => setClosedCount((c) => c + 1)}
          />
        </div>
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Size &quot;sm&quot;, Custom Icon &amp; Non-Dismissible
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            So sánh kích cỡ nhỏ gọn (size=&quot;sm&quot;), truyền custom icon và ẩn nút đóng (dismissible=&#123;false&#125;).
          </p>
        </div>

        <div className="space-y-3">
          <Alert
            type="info"
            size="sm"
            variant="bordered"
            dismissible={false}
            message="Alert nhỏ gọn không có nút đóng (size='sm', dismissible={false})."
          />
          <Alert
            type="warning"
            size="sm"
            variant="accent"
            dismissible={false}
            icon={<ShieldAlert className="h-4 w-4" strokeWidth={2} />}
            title="Cảnh báo bảo mật tùy chỉnh icon"
          >
            Không chia sẻ cụm từ khôi phục (Seed Phrase) hoặc Private Key cho bất kỳ ai.
          </Alert>
        </div>
      </Card>
    </div>
  );
}

export const alertDemoEntry: ComponentDemoEntry = {
  fileName: 'AlertDemo.tsx',
  Demo: AlertDemo,
  code: `import { Alert } from '@/shared/components';

export function AlertDemo() {
  return (
    <div className="space-y-3">
      <Alert type="info" variant="soft" title="Thông tin" message="Nội dung chi tiết." dismissible />
      <Alert type="success" variant="bordered" title="Thành công" message="Giao dịch hoàn tất." />
      <Alert type="warning" variant="accent" size="sm" message="Cảnh báo gọn nhẹ." dismissible={false} />
    </div>
  );
}`,
};
