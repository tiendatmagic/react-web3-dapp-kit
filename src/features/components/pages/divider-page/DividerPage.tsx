import { Card, Divider } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function DividerDemo() {
  return (
    <Card className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Horizontal &amp; Vertical Dividers
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Hỗ trợ 3 kiểu đường kẻ (solid, dashed, gradient), có hoặc không có nhãn (labelAlign: left / center / right).
        </p>
      </div>

      <div className="space-y-4">
        <span className="form-label">Plain Horizontal (không label)</span>
        <Divider variant="solid" />
        <Divider variant="dashed" />
        <Divider variant="gradient" />
      </div>

      <div className="space-y-4">
        <span className="form-label">Horizontal có label &amp; labelAlign</span>
        <Divider label="Left Aligned (solid)" labelAlign="left" variant="solid" />
        <Divider label="Center Aligned (dashed)" labelAlign="center" variant="dashed" />
        <Divider label="Right Aligned (gradient)" labelAlign="right" variant="gradient" />
      </div>

      <div className="space-y-3">
        <span className="form-label">Vertical Orientation</span>
        <div className="flex h-12 items-center gap-6">
          <span className="text-sm font-bold text-slate-700 dark:text-slate-200">BNB</span>
          <Divider orientation="vertical" variant="solid" />
          <span className="text-sm font-bold text-slate-700 dark:text-slate-200">ETH</span>
          <Divider orientation="vertical" variant="dashed" />
          <span className="text-sm font-bold text-slate-700 dark:text-slate-200">AVAX</span>
          <Divider orientation="vertical" variant="gradient" />
          <span className="text-sm font-bold text-slate-700 dark:text-slate-200">USDT</span>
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
      <Divider variant="solid" />
      <Divider label="Hoặc tiếp tục với" labelAlign="center" variant="dashed" />
      <Divider label="Gradient" labelAlign="left" variant="gradient" />
    </div>
  );
}`,
};
