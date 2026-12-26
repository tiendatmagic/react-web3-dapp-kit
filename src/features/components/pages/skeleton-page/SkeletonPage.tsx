import { useState } from 'react';
import {
  ButtonGroup,
  Card,
  Skeleton,
  SkeletonLoader,
  Slider,
  Switch,
  TabGroup,
  type SkeletonPreset,
} from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function SkeletonDemo() {
  const [preset, setPreset] = useState<SkeletonPreset>('table');
  const [animation, setAnimation] = useState<'shimmer' | 'pulse'>('shimmer');
  const [rows, setRows] = useState(4);
  const [cols, setCols] = useState(4);
  const [cards, setCards] = useState(3);
  const [showHeader, setShowHeader] = useState(true);

  return (
    <div className="space-y-6">
      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            SkeletonLoader Controls
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Chọn preset, chuyển hiệu ứng shimmer / pulse và điều chỉnh rows, cols, cards, showHeader.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <TabGroup
            size="sm"
            options={[
              { value: 'table', label: 'Table' },
              { value: 'dashboard', label: 'Dashboard' },
              { value: 'card-grid', label: 'Card Grid' },
              { value: 'form', label: 'Form' },
              { value: 'list', label: 'List' },
            ]}
            value={preset}
            onChange={(val) => setPreset(val as SkeletonPreset)}
          />

          <div className="flex flex-wrap items-center gap-4">
            <ButtonGroup
              size="sm"
              options={[
                { label: 'shimmer', value: 'shimmer' },
                { label: 'pulse', value: 'pulse' },
              ]}
              value={animation}
              onChange={(val) =>
                setAnimation(String(Array.isArray(val) ? val[0] : val) as 'shimmer' | 'pulse')
              }
            />
            <Switch
              type="inline"
              checked={showHeader}
              onChange={setShowHeader}
              label="showHeader"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Slider label="rows" min={2} max={8} value={rows} onChange={setRows} />
          <Slider label="cols" min={2} max={6} value={cols} onChange={setCols} />
          <Slider label="cards" min={2} max={6} value={cards} onChange={setCards} />
        </div>
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Live Preview ({preset})
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Bản xem trước trực tiếp SkeletonLoader kèm khối Skeleton cơ bản bên dưới.
          </p>
        </div>

        <SkeletonLoader
          type={preset}
          animation={animation}
          rows={rows}
          cols={cols}
          cards={cards}
          showHeader={showHeader}
        />

        <div className="space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          <span className="form-label">Skeleton Primitive (Custom Layout)</span>
          <div className="flex items-center gap-3">
            <Skeleton animation={animation} className="h-10 w-10 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton animation={animation} className="h-3.5 w-1/3 rounded-md" />
              <Skeleton animation={animation} className="h-3 w-2/3 rounded-md" />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export const skeletonDemoEntry: ComponentDemoEntry = {
  fileName: 'SkeletonDemo.tsx',
  Demo: SkeletonDemo,
  code: `import { Skeleton, SkeletonLoader } from '@/shared/components';

export function SkeletonDemo() {
  return (
    <div className="space-y-4">
      <SkeletonLoader type="table" rows={4} cols={4} animation="shimmer" showHeader />
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-full" animation="pulse" />
        <Skeleton className="h-4 w-48 rounded-md" animation="pulse" />
      </div>
    </div>
  );
}`,
};
