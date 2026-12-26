import { Button, Card, Ripple } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function RippleDemo() {
  return (
    <Card className="flex flex-wrap items-center gap-4">
      <Ripple className="rounded-xl">
        <div className="cursor-pointer rounded-xl border border-slate-200/80 bg-slate-50 px-6 py-4 text-sm font-bold text-slate-800 select-none dark:border-slate-700 dark:bg-slate-800/60 dark:text-white">
          Click anywhere for Ripple
        </div>
      </Ripple>
      <Ripple color="rgba(13, 148, 136, 0.35)" className="rounded-xl">
        <Button variant="outline">Colored Ripple</Button>
      </Ripple>
      <Ripple centered color="rgba(2, 132, 199, 0.35)" className="rounded-xl">
        <Button variant="secondary">Centered Ripple</Button>
      </Ripple>
    </Card>
  );
}

export const rippleDemoEntry: ComponentDemoEntry = {
  fileName: 'RippleDemo.tsx',
  Demo: RippleDemo,
  code: `import { Ripple } from '@/shared/components';

export function RippleDemo() {
  return (
    <Ripple className="rounded-xl">
      <div className="cursor-pointer rounded-xl border px-6 py-4 font-bold">
        Click for Ripple
      </div>
    </Ripple>
  );
}`,
};
