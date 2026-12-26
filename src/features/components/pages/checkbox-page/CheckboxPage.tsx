import { useState } from 'react';
import { Badge, Card, Checkbox } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function CheckboxDemo() {
  const [items, setItems] = useState([true, false, true]);
  const allChecked = items.every(Boolean);
  const someChecked = items.some(Boolean) && !allChecked;

  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Checkbox States (Indeterminate, Description, Compact &amp; Disabled)
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Hỗ trợ trạng thái trung gian indeterminate, mô tả phụ description, children tùy biến và compact.
        </p>
      </div>

      <div className="space-y-3">
        <Checkbox
          checked={allChecked}
          indeterminate={someChecked}
          onChange={(checked) => setItems([checked, checked, checked])}
          label="Chọn tất cả quyền truy cập (Select All)"
          description="Bật/tắt toàn bộ nhóm quyền con bên dưới."
        />
        <div className="ml-6 space-y-2.5 border-l-2 border-slate-200 pl-4 dark:border-slate-800">
          <Checkbox
            compact
            checked={items[0]}
            onChange={(checked) => setItems([checked, items[1], items[2]])}
            label="Đọc số dư tài khoản"
          />
          <Checkbox
            compact
            checked={items[1]}
            onChange={(checked) => setItems([items[0], checked, items[2]])}
            label="Đề xuất giao dịch"
          >
            <Badge variant="info" size="sm" className="ml-2">Beta</Badge>
          </Checkbox>
          <Checkbox
            compact
            checked={items[2]}
            onChange={(checked) => setItems([items[0], items[1], checked])}
            label="Nhận thông báo on-chain"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-6 pt-1">
        <Checkbox checked={false} disabled onChange={() => {}} label="Disabled (Unchecked)" />
        <Checkbox checked disabled onChange={() => {}} label="Disabled (Checked)" />
      </div>
    </Card>
  );
}

export const checkboxDemoEntry: ComponentDemoEntry = {
  fileName: 'CheckboxDemo.tsx',
  Demo: CheckboxDemo,
  code: `import { useState } from 'react';
import { Checkbox } from '@/shared/components';

export function CheckboxDemo() {
  const [checked, setChecked] = useState(true);

  return (
    <Checkbox
      checked={checked}
      onChange={setChecked}
      label="Đọc số dư tài khoản"
      description="Cho phép ứng dụng hiển thị danh sách token của bạn."
    />
  );
}`,
};
