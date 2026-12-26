import { ShieldCheck, Sparkles } from 'lucide-react';
import { useToast } from '@/core/contexts/toast.context';
import { Badge, Card } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function BadgeDemo() {
  const { showToast } = useToast();

  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Badge Variants, Sizes, Rounded &amp; Interactive
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Đầy đủ 8 variant màu, 3 kích cỡ sm / md / lg, 5 mức bo góc, pulse indicator và interactive badge.
        </p>
      </div>

      <div className="space-y-2.5">
        <span className="form-label">8 Variants</span>
        <div className="flex flex-wrap gap-2">
          <Badge variant="primary">Primary</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="neutral">Neutral</Badge>
          <Badge variant="ultra">Ultra</Badge>
        </div>
      </div>

      <div className="space-y-2.5">
        <span className="form-label">Sizes &amp; Rounded</span>
        <div className="flex flex-wrap items-center gap-2">
          <Badge size="sm" rounded="sm">sm</Badge>
          <Badge size="md" rounded="md">md</Badge>
          <Badge size="lg" rounded="lg">lg</Badge>
          <Badge size="md" rounded="xl" variant="secondary">xl</Badge>
          <Badge size="md" rounded="full" variant="info">full</Badge>
        </div>
      </div>

      <div className="space-y-2.5">
        <span className="form-label">Pulse, Icon &amp; Interactive</span>
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="success" pulse>Online Node</Badge>
          <Badge variant="primary">
            <ShieldCheck className="mr-1 h-3.5 w-3.5" strokeWidth={2.2} />
            Verified
          </Badge>
          <Badge
            variant="ultra"
            interactive
            onClick={() => showToast('Bạn vừa nhấn vào Interactive Badge!', 'info')}
          >
            <Sparkles className="mr-1 h-3.5 w-3.5" strokeWidth={2.2} />
            Click me
          </Badge>
        </div>
      </div>
    </Card>
  );
}

export const badgeDemoEntry: ComponentDemoEntry = {
  fileName: 'BadgeDemo.tsx',
  Demo: BadgeDemo,
  code: `import { Badge } from '@/shared/components';

export function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="primary">Primary</Badge>
      <Badge variant="success" pulse>Online</Badge>
      <Badge variant="ultra" interactive onClick={() => console.log('clicked')}>Click me</Badge>
    </div>
  );
}`,
};
