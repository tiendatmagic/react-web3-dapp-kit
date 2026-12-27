import { Trash2 } from 'lucide-react';
import { useToast } from '@/core/contexts/toast.context';
import { Button, Card, Popconfirm } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function PopconfirmDemo() {
  const { showToast } = useToast();

  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Popconfirm Variants &amp; Placements
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Xác nhận hành động nhanh ngay cạnh nút bấm với 3 sắc thái danger, warning và primary.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Popconfirm
          variant="danger"
          placement="top"
          title="Xóa bản ghi này?"
          description="Thao tác này không thể hoàn tác."
          confirmText="Xóa"
          onConfirm={() => showToast('Đã xác nhận xóa!', 'success')}
        >
          <Button variant="danger-light" size="sm">
            <Trash2 className="h-3.5 w-3.5" strokeWidth={2} />
            Xóa (Danger)
          </Button>
        </Popconfirm>

        <Popconfirm
          variant="warning"
          placement="bottom"
          title="Đặt lại bộ lọc?"
          description="Mọi điều kiện lọc hiện tại sẽ quay về mặc định."
          onConfirm={() => showToast('Đã đặt lại bộ lọc.', 'info')}
        >
          <Button variant="outline" size="sm">
            Đặt lại (Warning)
          </Button>
        </Popconfirm>

        <Popconfirm
          variant="primary"
          placement="right"
          title="Xuất dữ liệu giao dịch?"
          description="Tệp CSV sẽ được tạo từ danh sách hiện tại."
          confirmText="Xuất file"
          onConfirm={() => showToast('Đang xuất CSV...', 'success')}
        >
          <Button variant="secondary" size="sm">
            Xuất CSV (Primary)
          </Button>
        </Popconfirm>
      </div>
    </Card>
  );
}

export const popconfirmDemoEntry: ComponentDemoEntry = {
  fileName: 'PopconfirmDemo.tsx',
  Demo: PopconfirmDemo,
  code: `import { Button, Popconfirm } from '@/shared/components';

export function PopconfirmDemo() {
  return (
    <Popconfirm
      variant="danger"
      title="Xóa bản ghi này?"
      description="Thao tác này không thể hoàn tác."
      confirmText="Xóa"
      onConfirm={() => console.log('deleted')}
    >
      <Button variant="danger-light" size="sm">Xóa</Button>
    </Popconfirm>
  );
}`,
};
