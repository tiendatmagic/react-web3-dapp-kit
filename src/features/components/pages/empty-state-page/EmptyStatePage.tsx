import { Inbox, SearchX, Users } from 'lucide-react';
import { Button, Card, EmptyState } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function EmptyStateDemo() {
  return (
    <div className="space-y-6">
      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Kích cỡ chuẩn (md) &amp; lớn (lg)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Hiển thị khi trang danh sách hoặc bảng dữ liệu chưa có bản ghi nào, kèm nút hành động.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200/60 p-2 dark:border-slate-800/60">
            <EmptyState
              size="md"
              icon={<Inbox className="h-7 w-7" strokeWidth={1.8} />}
              title="Chưa có giao dịch nào"
              description="Các giao dịch Swap, Transfer hoặc Stake sẽ hiển thị tại đây."
            >
              <Button variant="primary" size="sm" className="mt-4">Tạo giao dịch đầu tiên</Button>
            </EmptyState>
          </div>
          <div className="rounded-xl border border-slate-200/60 p-2 dark:border-slate-800/60">
            <EmptyState
              size="lg"
              icon={<Inbox className="h-8 w-8" strokeWidth={1.8} />}
              title="Kho lưu trữ trống (size=&quot;lg&quot;)"
              description="Bắt đầu bằng cách kết nối ví hoặc nhập cấu hình danh mục đầu tiên của bạn."
            >
              <Button variant="outline" size="sm" className="mt-4">Nhập dữ liệu</Button>
            </EmptyState>
          </div>
        </div>
      </Card>

      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            3 Tình huống thực tế (size=&quot;sm&quot;)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Phù hợp đặt trong card nhỏ, drawer, modal hoặc kết quả tìm kiếm rỗng.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200/60 p-3 dark:border-slate-800/60">
            <EmptyState
              size="sm"
              icon={<SearchX className="h-6 w-6" strokeWidth={1.8} />}
              title="Không thấy kết quả"
              description="Thử điều chỉnh từ khóa hoặc bỏ bớt bộ lọc."
            />
          </div>
          <div className="rounded-xl border border-slate-200/60 p-3 dark:border-slate-800/60">
            <EmptyState
              size="sm"
              icon={<Inbox className="h-6 w-6" strokeWidth={1.8} />}
              title="Chưa có lệnh chờ"
              description="Tất cả giao dịch đã được xử lý xong."
            />
          </div>
          <div className="rounded-xl border border-slate-200/60 p-3 dark:border-slate-800/60">
            <EmptyState
              size="sm"
              icon={<Users className="h-6 w-6" strokeWidth={1.8} />}
              title="Chưa có thành viên"
              description="Mời thêm địa chỉ ví tham gia nhóm."
            />
          </div>
        </div>
      </Card>
    </div>
  );
}

export const emptyStateDemoEntry: ComponentDemoEntry = {
  fileName: 'EmptyStateDemo.tsx',
  Demo: EmptyStateDemo,
  code: `import { Inbox } from 'lucide-react';
import { Button, EmptyState } from '@/shared/components';

export function EmptyStateDemo() {
  return (
    <EmptyState
      size="lg"
      icon={<Inbox className="h-8 w-8" />}
      title="Chưa có giao dịch nào"
      description="Các giao dịch của bạn sẽ hiển thị tại đây."
    >
      <Button variant="primary" size="sm" className="mt-4">Tạo giao dịch</Button>
    </EmptyState>
  );
}`,
};
