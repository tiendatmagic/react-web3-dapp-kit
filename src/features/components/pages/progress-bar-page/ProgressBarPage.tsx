import { useState } from 'react';
import { Button, Card, ProgressBar } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function ProgressBarDemo() {
  const [val, setVal] = useState(65);
  return (
    <Card className="max-w-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
          Progress: {val}%
        </span>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setVal((v) => Math.max(0, v - 10))}>
            -10%
          </Button>
          <Button size="sm" variant="primary" onClick={() => setVal((v) => Math.min(100, v + 10))}>
            +10%
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <ProgressBar value={val} size="sm" />
        <ProgressBar value={val} size="md" />
        <ProgressBar value={val} size="lg" striped animated />
        <ProgressBar value={val} size="md" barClassName="bg-emerald-500" />
        <ProgressBar value={0} size="md" indeterminate />
      </div>
    </Card>
  );
}

export const progressBarDemoEntry: ComponentDemoEntry = {
  fileName: 'ProgressBarDemo.tsx',
  Demo: ProgressBarDemo,
  code: `import { ProgressBar } from '@/shared/components';

export function ProgressBarDemo() {
  return (
    <div className="space-y-4">
      <ProgressBar value={75} />
      <ProgressBar value={60} size="lg" striped animated />
      <ProgressBar value={0} indeterminate />
    </div>
  );
}`,
};
