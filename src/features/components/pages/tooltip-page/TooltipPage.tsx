import { Button, Card, Tooltip } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function TooltipDemo() {
  return (
    <Card className="space-y-4">
      <span className="form-label">4 vị trí hiển thị (Placement)</span>
      <div className="flex flex-wrap gap-2.5 pt-1">
        <Tooltip content="Chú thích phía trên" placement="top">
          <Button variant="cancel" size="sm">Top</Button>
        </Tooltip>
        <Tooltip content="Chú thích phía dưới" placement="bottom">
          <Button variant="cancel" size="sm">Bottom</Button>
        </Tooltip>
        <Tooltip content="Chú thích bên trái" placement="left">
          <Button variant="cancel" size="sm">Left</Button>
        </Tooltip>
        <Tooltip content="Chú thích bên phải" placement="right">
          <Button variant="cancel" size="sm">Right</Button>
        </Tooltip>
        <Tooltip content="Hiện tức thì (delayMs = 0)" placement="top" delayMs={0}>
          <Button variant="outline" size="sm">Instant</Button>
        </Tooltip>
      </div>
    </Card>
  );
}

export const tooltipDemoEntry: ComponentDemoEntry = {
  fileName: 'TooltipDemo.tsx',
  Demo: TooltipDemo,
  code: `import { Button, Tooltip } from '@/shared/components';

export function TooltipDemo() {
  return (
    <Tooltip content="Top placement" placement="top">
      <Button variant="outline">Hover me</Button>
    </Tooltip>
  );
}`,
};
