import { useState } from 'react';
import { Button, Card, CountUpNumber, ScrollReveal } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function ScrollRevealDemo() {
  const [seed, setSeed] = useState(0);
  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
          CountUpNumber &amp; ScrollReveal Stagger
        </span>
        <Button size="sm" variant="outline" onClick={() => setSeed((s) => s + 1)}>
          Replay Animation
        </Button>
      </div>
      <div key={seed} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ScrollReveal delayMs={0}>
          <div className="rounded-xl border border-slate-200/70 p-4 text-center dark:border-slate-800">
            <div className="text-2xl font-black text-primary">
              <CountUpNumber target={52} />+
            </div>
            <div className="text-xs font-semibold text-slate-500">Shared Components</div>
          </div>
        </ScrollReveal>
        <ScrollReveal delayMs={120}>
          <div className="rounded-xl border border-slate-200/70 p-4 text-center dark:border-slate-800">
            <div className="text-2xl font-black text-secondary">
              <CountUpNumber target={7} />
            </div>
            <div className="text-xs font-semibold text-slate-500">EVM Chains</div>
          </div>
        </ScrollReveal>
        <ScrollReveal delayMs={240}>
          <div className="rounded-xl border border-slate-200/70 p-4 text-center dark:border-slate-800">
            <div className="text-2xl font-black text-emerald-600">
              <CountUpNumber target={100} />%
            </div>
            <div className="text-xs font-semibold text-slate-500">TypeScript Strict</div>
          </div>
        </ScrollReveal>
      </div>
    </Card>
  );
}

export const scrollRevealDemoEntry: ComponentDemoEntry = {
  fileName: 'ScrollRevealDemo.tsx',
  Demo: ScrollRevealDemo,
  code: `import { CountUpNumber, ScrollReveal } from '@/shared/components';

export function ScrollRevealDemo() {
  return (
    <ScrollReveal delayMs={120}>
      <div className="text-3xl font-black text-primary">
        <CountUpNumber target={52} />+
      </div>
    </ScrollReveal>
  );
}`,
};
