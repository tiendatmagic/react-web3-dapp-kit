import { Button, Card, Popover } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function PopoverDemo() {
  return (
    <Card className="space-y-5">
      <div className="space-y-2">
        <span className="form-label">4 hướng mở (Click Trigger)</span>
        <div className="flex flex-wrap gap-2.5 pt-1">
          {(['top', 'bottom', 'left', 'right'] as const).map((placement) => (
            <Popover
              key={placement}
              trigger="click"
              placement={placement}
              content={
                <div className="space-y-1 text-xs">
                  <div className="font-extrabold text-slate-900 dark:text-white">
                    Gas Estimate ({placement})
                  </div>
                  <p className="text-slate-500 dark:text-slate-400">~0.00042 BNB ($0.25)</p>
                </div>
              }
            >
              <Button variant="outline" size="sm">
                Click {placement}
              </Button>
            </Popover>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Popover
          trigger="hover"
          placement="top"
          content={<div className="text-xs">Hiển thị tức thì khi rê chuột qua nút.</div>}
        >
          <Button variant="secondary" size="sm">
            Hover Popover
          </Button>
        </Popover>

        <Popover
          trigger="click"
          placement="bottom"
          title="Thông tin mạng lưới"
          description="Chi tiết RPC và phí gas ước tính."
          showClose
          content={
            <div className="space-y-1.5 text-xs">
              <div>Chain ID: <strong className="font-mono">56</strong></div>
              <div>Explorer: <strong>bscscan.com</strong></div>
            </div>
          }
        >
          <Button variant="primary" size="sm">
            Popover có Title &amp; Close
          </Button>
        </Popover>
      </div>
    </Card>
  );
}

export const popoverDemoEntry: ComponentDemoEntry = {
  fileName: 'PopoverDemo.tsx',
  Demo: PopoverDemo,
  code: `import { Button, Popover } from '@/shared/components';

export function PopoverDemo() {
  return (
    <Popover
      trigger="click"
      placement="bottom"
      title="Gas Info"
      showClose
      content={<div className="text-xs">Gas estimate: ~0.00042 BNB</div>}
    >
      <Button variant="outline">Gas Info</Button>
    </Popover>
  );
}`,
};
