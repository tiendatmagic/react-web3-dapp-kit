import { Button, Card } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function CardDemo() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <Card>
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Default Card</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Bề mặt phẳng sạch sẽ với viền mảnh 1px và bo góc tối đa 12px.
        </p>
      </Card>
      <Card className="border-primary/35">
        <h3 className="text-base font-extrabold text-primary">Accent Card</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Tùy biến viền nhấn màu thương hiệu để làm nổi bật nội dung quan trọng.
        </p>
      </Card>
      <Card className="flex flex-col justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            Wallet Summary
          </span>
          <h3 className="mt-1 text-lg font-black text-slate-900 dark:text-white">$24,850.00</h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Cập nhật từ 7 mạng EVM.
          </p>
        </div>
        <div className="flex justify-end gap-2">
          <Button size="sm" variant="outline">Chi tiết</Button>
          <Button size="sm" variant="primary">Gửi</Button>
        </div>
      </Card>
    </div>
  );
}

export const cardDemoEntry: ComponentDemoEntry = {
  fileName: 'CardDemo.tsx',
  Demo: CardDemo,
  code: `import { Card } from '@/shared/components';

export function CardDemo() {
  return (
    <Card>
      <h3 className="text-base font-extrabold">Default Card</h3>
      <p className="mt-1 text-sm text-slate-500">Clean surface with hairline border.</p>
    </Card>
  );
}`,
};
