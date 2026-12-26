import { ShieldCheck } from 'lucide-react';
import { Badge, Button, Card, Input, Tooltip } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function TooltipDemo() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            4 Hướng Placement
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Tự động định vị trên, dưới, trái hoặc phải phần tử kích hoạt.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {(['top', 'bottom', 'left', 'right'] as const).map((placement) => (
            <Tooltip key={placement} content={`Tooltip ở ${placement}`} placement={placement}>
              <Button size="sm" variant="outline">{placement}</Button>
            </Tooltip>
          ))}
        </div>
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Delay &amp; Disabled
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            So sánh delayMs=0 (tức thì), delayMs=500 (trễ) và disabled=true.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Tooltip content="Hiện tức thì (0ms)" delayMs={0}>
            <Button size="sm" variant="primary">Instant (0ms)</Button>
          </Tooltip>
          <Tooltip content="Hiện sau 500ms" delayMs={500}>
            <Button size="sm" variant="secondary">Delayed (500ms)</Button>
          </Tooltip>
          <Tooltip content="Sẽ không hiện" disabled>
            <Button size="sm" variant="outline">Disabled</Button>
          </Tooltip>
        </div>
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Rich Content &amp; Input
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Truyền ReactNode có icon/badge vào content hoặc gắn lên ô nhập liệu.
          </p>
        </div>

        <div className="space-y-3">
          <Tooltip
            content={
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" strokeWidth={2} />
                <span>Đã kiểm toán bởi CertiK</span>
              </span>
            }
          >
            <Badge variant="success" className="cursor-help">
              Verified Contract
            </Badge>
          </Tooltip>

          <Tooltip content="Địa chỉ bắt đầu bằng 0x và dài 42 ký tự" placement="top">
            <Input placeholder="Di chuột để xem hướng dẫn..." />
          </Tooltip>
        </div>
      </Card>
    </div>
  );
}

export const tooltipDemoEntry: ComponentDemoEntry = {
  fileName: 'TooltipDemo.tsx',
  Demo: TooltipDemo,
  code: `import { Button, Tooltip } from '@/shared/components';

export function TooltipDemo() {
  return (
    <div className="flex gap-2">
      <Tooltip content="Hiện tức thì" delayMs={0} placement="top">
        <Button size="sm" variant="primary">Instant</Button>
      </Tooltip>
      <Tooltip content="Hiện sau 500ms" delayMs={500} placement="right">
        <Button size="sm" variant="outline">Delayed</Button>
      </Tooltip>
    </div>
  );
}`,
};
