import { useState } from 'react';
import { Card, Rating } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function RatingDemo() {
  const [basic, setBasic] = useState(4);
  const [half, setHalf] = useState(3.5);
  const [primary, setPrimary] = useState(4);
  const [danger, setDanger] = useState(3);

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Basic &amp; Labels
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Hỗ trợ allowClear, phím mũi tên và nhãn đánh giá theo mức sao.
          </p>
        </div>
        <Rating
          value={basic}
          onChange={setBasic}
          showValue
          showHoverHint
          labels={['Tệ', 'Kém', 'Ổn', 'Tốt', 'Xuất sắc']}
        />
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Half Star &amp; Hover Diff Preview
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Rê chuột nửa trái hoặc nửa phải của sao để chọn bước 0.5 kèm gợi ý.
          </p>
        </div>
        <Rating value={half} onChange={setHalf} allowHalf showValue showHoverHint size="lg" />
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Colors &amp; Sizes
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Tùy chỉnh kích cỡ sm / md / lg và màu warning / primary / danger.
          </p>
        </div>
        <div className="space-y-3">
          <Rating value={primary} onChange={setPrimary} color="primary" size="sm" showValue />
          <Rating value={danger} onChange={setDanger} color="danger" size="md" showValue />
        </div>
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Read-only &amp; Disabled
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Trạng thái chỉ đọc cho điểm đánh giá cố định và trạng thái vô hiệu hóa.
          </p>
        </div>
        <div className="space-y-3">
          <Rating value={4.5} allowHalf readOnly showValue />
          <Rating value={3} disabled showValue />
        </div>
      </Card>
    </div>
  );
}

export const ratingDemoEntry: ComponentDemoEntry = {
  fileName: 'RatingDemo.tsx',
  Demo: RatingDemo,
  code: `import { useState } from 'react';
import { Rating } from '@/shared/components';

export function RatingDemo() {
  const [value, setValue] = useState(3.5);

  return (
    <Rating
      value={value}
      onChange={setValue}
      allowHalf
      showValue
      showHoverHint
      labels={['Tệ', 'Kém', 'Ổn', 'Tốt', 'Xuất sắc']}
    />
  );
}`,
};
