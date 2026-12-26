import { useState } from 'react';
import { Button, Card, ProgressBar, Slider } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function ProgressBarDemo() {
  const [val, setVal] = useState(65);
  const customMax = 250;
  const customVal = Math.round((val / 100) * customMax);

  return (
    <div className="space-y-6">
      <Card className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Interactive Progress Controls
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Điều khiển giá trị chung bằng nút -10% / +10% hoặc kéo Slider để xem trực tiếp.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => setVal((v) => Math.max(0, v - 10))}>
              -10%
            </Button>
            <Button size="sm" variant="primary" onClick={() => setVal((v) => Math.min(100, v + 10))}>
              +10%
            </Button>
          </div>
        </div>

        <Slider
          label="Giá trị tiến trình (%)"
          value={val}
          onChange={setVal}
          formatValue={(v) => `${v}%`}
        />
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Sizes &amp; Custom max
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Đủ 3 kích cỡ sm / md / lg và thanh đo theo max={customMax}.
            </p>
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <span className="form-label">Small (sm) — {val}%</span>
              <ProgressBar value={val} size="sm" ariaLabel="Tiến trình nhỏ" />
            </div>
            <div className="space-y-1">
              <span className="form-label">Medium (md) — {val}%</span>
              <ProgressBar value={val} size="md" ariaLabel="Tiến trình vừa" />
            </div>
            <div className="space-y-1">
              <span className="form-label">Large (lg) — {val}%</span>
              <ProgressBar value={val} size="lg" ariaLabel="Tiến trình lớn" />
            </div>
            <div className="space-y-1">
              <span className="form-label">Custom max ({customVal} / {customMax})</span>
              <ProgressBar
                value={customVal}
                max={customMax}
                size="md"
                trackClassName="bg-sky-100 dark:bg-sky-950/60"
                barClassName="bg-gradient-to-r from-sky-500 to-teal-500"
              />
            </div>
          </div>
        </Card>

        <Card className="space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Color Variants, Striped &amp; Indeterminate
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Tùy chỉnh màu qua barClassName, sọc tĩnh (striped), sọc chuyển động và indeterminate.
            </p>
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <span className="form-label">Success</span>
              <ProgressBar value={val} size="md" barClassName="bg-emerald-500" />
            </div>
            <div className="space-y-1">
              <span className="form-label">Warning (Striped Static)</span>
              <ProgressBar value={val} size="md" striped barClassName="bg-amber-500" />
            </div>
            <div className="space-y-1">
              <span className="form-label">Danger (Striped Animated)</span>
              <ProgressBar value={val} size="md" striped animated barClassName="bg-rose-500" />
            </div>
            <div className="space-y-1">
              <span className="form-label">Indeterminate (Không xác định thời gian)</span>
              <ProgressBar value={0} size="md" indeterminate ariaLabel="Đang đồng bộ dữ liệu" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export const progressBarDemoEntry: ComponentDemoEntry = {
  fileName: 'ProgressBarDemo.tsx',
  Demo: ProgressBarDemo,
  code: `import { ProgressBar } from '@/shared/components';

export function ProgressBarDemo() {
  return (
    <div className="space-y-3">
      <ProgressBar value={65} size="sm" />
      <ProgressBar value={160} max={250} size="md" barClassName="bg-emerald-500" />
      <ProgressBar value={65} size="md" striped animated />
      <ProgressBar value={0} size="md" indeterminate ariaLabel="Loading" />
    </div>
  );
}`,
};
