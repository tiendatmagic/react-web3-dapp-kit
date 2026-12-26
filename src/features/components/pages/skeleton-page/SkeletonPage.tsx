import { useState } from 'react';
import { Card, Skeleton, SkeletonLoader, TabGroup, type SkeletonPreset } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function SkeletonDemo() {
  const [preset, setPreset] = useState<SkeletonPreset>('card-grid');
  return (
    <Card className="space-y-5">
      <div className="space-y-3">
        <span className="form-label">Skeleton Primitives</span>
        <div className="flex max-w-md items-center gap-3">
          <Skeleton className="h-11 w-11 shrink-0 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-1/3" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="form-label">SkeletonLoader Presets</span>
          <div className="w-fit overflow-x-auto">
            <TabGroup
              size="sm"
              value={preset}
              onChange={(val) => setPreset(val)}
              options={[
                { value: 'card-grid', label: 'Card Grid' },
                { value: 'table', label: 'Table' },
                { value: 'dashboard', label: 'Dashboard' },
                { value: 'form', label: 'Form' },
                { value: 'list', label: 'List' },
              ]}
            />
          </div>
        </div>
        <SkeletonLoader type={preset} />
      </div>
    </Card>
  );
}

export const skeletonDemoEntry: ComponentDemoEntry = {
  fileName: 'SkeletonDemo.tsx',
  Demo: SkeletonDemo,
  code: `import { Skeleton, SkeletonLoader } from '@/shared/components';

export function SkeletonDemo() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-4 w-1/3" />
      <SkeletonLoader type="card-grid" />
    </div>
  );
}`,
};
