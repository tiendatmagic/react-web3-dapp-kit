import { useState } from 'react';
import { Card, Radio } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function RadioDemo() {
  const [speed, setSpeed] = useState<'standard' | 'fast' | 'instant'>('fast');
  return (
    <Card className="space-y-4">
      <span className="form-label">Tốc độ xử lý giao dịch (Gas Speed)</span>
      <div className="flex flex-wrap gap-5">
        <Radio name="gas" value="standard" checked={speed === 'standard'} onChange={() => setSpeed('standard')} label="Standard (~15s)" />
        <Radio name="gas" value="fast" checked={speed === 'fast'} onChange={() => setSpeed('fast')} label="Fast (~5s)" />
        <Radio name="gas" value="instant" checked={speed === 'instant'} onChange={() => setSpeed('instant')} label="Instant (~2s)" />
        <Radio name="gas" value="locked" checked={false} disabled onChange={() => {}} label="Disabled" />
      </div>
      <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        selected = &quot;{speed}&quot;
      </div>
    </Card>
  );
}

export const radioDemoEntry: ComponentDemoEntry = {
  fileName: 'RadioDemo.tsx',
  Demo: RadioDemo,
  code: `import { useState } from 'react';
import { Radio } from '@/shared/components';

export function RadioDemo() {
  const [speed, setSpeed] = useState('fast');

  return (
    <div className="flex gap-4">
      <Radio name="gas" value="standard" checked={speed === 'standard'} onChange={() => setSpeed('standard')} label="Standard" />
      <Radio name="gas" value="fast" checked={speed === 'fast'} onChange={() => setSpeed('fast')} label="Fast" />
    </div>
  );
}`,
};
