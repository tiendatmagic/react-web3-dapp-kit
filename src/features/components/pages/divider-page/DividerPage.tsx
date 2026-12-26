import { Minus } from 'lucide-react';
import { Card, Divider } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function DividerDemo() {
  return (
    <Card className="space-y-6">
      <div className="space-y-4">
        <h4 className="flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
          <Minus className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
          Horizontal Dividers
        </h4>
        <Divider label="HOẶC" labelAlign="center" variant="solid" />
        <Divider label="Nét đứt bên trái" labelAlign="left" variant="dashed" />
        <Divider label="Gradient bên phải" labelAlign="right" variant="gradient" />
      </div>

      <div className="space-y-2">
        <span className="form-label">Vertical Divider</span>
        <div className="flex h-10 items-center gap-4 text-xs font-bold text-slate-600 dark:text-slate-300">
          <span>Ethereum</span>
          <Divider orientation="vertical" />
          <span>BSC</span>
          <Divider orientation="vertical" variant="dashed" />
          <span>Arbitrum</span>
          <Divider orientation="vertical" variant="gradient" />
          <span>Avalanche</span>
        </div>
      </div>
    </Card>
  );
}

export const dividerDemoEntry: ComponentDemoEntry = {
  fileName: 'DividerDemo.tsx',
  Demo: DividerDemo,
  code: `import { Divider } from '@/shared/components';

export function DividerDemo() {
  return (
    <div className="space-y-4">
      <Divider label="OR" labelAlign="center" variant="solid" />
      <Divider label="Dashed" labelAlign="left" variant="dashed" />
      <Divider label="Gradient" labelAlign="right" variant="gradient" />
    </div>
  );
}`,
};
