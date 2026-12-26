import { useState } from 'react';
import { Card, Checkbox } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function CheckboxDemo() {
  const [items, setItems] = useState([true, false, true]);
  const allChecked = items.every(Boolean);
  const someChecked = items.some(Boolean) && !allChecked;

  return (
    <Card className="space-y-4">
      <div className="border-b border-slate-100 pb-3 dark:border-slate-800/60">
        <Checkbox
          checked={allChecked}
          indeterminate={someChecked}
          onChange={(next) => setItems([next, next, next])}
          label="Chọn tất cả quyền ví"
        />
      </div>
      <div className="space-y-2.5 pl-6">
        {['Đọc số dư token', 'Phê duyệt chi tiêu (Approve)', 'Ký tin nhắn xác thực'].map((label, idx) => (
          <Checkbox
            key={label}
            checked={items[idx]}
            onChange={(next) =>
              setItems((prev) => prev.map((v, i) => (i === idx ? next : v)))
            }
            label={label}
            compact
          />
        ))}
      </div>
      <div className="pt-2">
        <Checkbox checked={false} disabled onChange={() => {}} label="Quyền bị khóa (Disabled)" />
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

  return <Checkbox checked={checked} onChange={setChecked} label="Accept Terms" />;
}`,
};
