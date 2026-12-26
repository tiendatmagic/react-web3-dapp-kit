import { useState } from 'react';
import { Layers, ShieldCheck, Zap } from 'lucide-react';
import { useToast } from '@/core/contexts/toast.context';
import { Badge, Button, Card } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function CardDemo() {
  const { showToast } = useToast();
  const [clicks, setClicks] = useState(0);

  const features = [
    {
      id: 'swap',
      title: 'Instant Swap',
      badge: 'Live',
      variant: 'success' as const,
      desc: 'Hoán đổi token đa chuỗi với định tuyến thanh khoản tự động.',
      icon: Zap,
    },
    {
      id: 'vault',
      title: 'Staking Vaults',
      badge: 'APY 12.4%',
      variant: 'primary' as const,
      desc: 'Gửi tài sản vào hợp đồng thông minh đã được kiểm toán.',
      icon: ShieldCheck,
    },
    {
      id: 'bridge',
      title: 'Cross-Chain Bridge',
      badge: '7 Networks',
      variant: 'info' as const,
      desc: 'Chuyển tài sản mượt mà giữa Ethereum, BSC, Arbitrum và Avalanche.',
      icon: Layers,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Static vs Interactive Card
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            So sánh thẻ tĩnh mặc định và thẻ tương tác (interactive=&#123;true&#125;) có phản hồi hover/click.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Default Card</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Bề mặt phẳng sạch sẽ với viền mảnh 1px và bo góc tối đa 12px.
            </p>
          </Card>

          <Card
            interactive
            role="button"
            tabIndex={0}
            onClick={() => {
              const next = clicks + 1;
              setClicks(next);
              showToast(`Bạn đã nhấn Interactive Card (${next} lần)`, 'info');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const next = clicks + 1;
                setClicks(next);
                showToast(`Bạn đã nhấn Interactive Card (${next} lần)`, 'info');
              }
            }}
            className="cursor-pointer border-primary/35 select-none"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-primary">Interactive Card</h3>
              <Badge variant="primary" size="sm">Clicks: {clicks}</Badge>
            </div>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Di chuột hoặc nhấn vào thẻ để kích hoạt hành động và thông báo Toast.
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
      </div>

      <div className="space-y-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Interactive Card Grid
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Lưới 3 thẻ tính năng Web3 dùng Card interactive kết hợp icon và Badge.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.id}
                interactive
                onClick={() => showToast(`Mở module ${item.title}`, 'success')}
                className="cursor-pointer space-y-3 select-none"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <Badge variant={item.variant} size="sm">{item.badge}</Badge>
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export const cardDemoEntry: ComponentDemoEntry = {
  fileName: 'CardDemo.tsx',
  Demo: CardDemo,
  code: `import { Badge, Card } from '@/shared/components';

export function CardDemo() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Card>
        <h3 className="text-base font-extrabold">Default Card</h3>
        <p className="mt-1 text-sm text-slate-500">Clean surface with hairline border.</p>
      </Card>
      <Card interactive onClick={() => console.log('clicked')} className="cursor-pointer">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-primary">Interactive Card</h3>
          <Badge variant="primary" size="sm">Clickable</Badge>
        </div>
        <p className="mt-1 text-sm text-slate-500">Hover and click to trigger actions.</p>
      </Card>
    </div>
  );
}`,
};
