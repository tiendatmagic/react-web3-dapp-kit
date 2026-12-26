import { BadgeCheck } from 'lucide-react';
import { Badge, Card } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function BadgeDemo() {
  return (
    <Card className="space-y-5">
      <h4 className="flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
        <BadgeCheck className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
        Badges &amp; Status Tags
      </h4>

      <div className="space-y-2">
        <span className="form-label">Variants</span>
        <div className="flex flex-wrap gap-2 pt-1">
          <Badge variant="primary">Primary</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="success" pulse>Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="neutral">Neutral</Badge>
          <Badge variant="ultra" interactive>Ultra</Badge>
        </div>
      </div>

      <div className="space-y-2">
        <span className="form-label">Sizes</span>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Badge variant="primary" size="sm">Small</Badge>
          <Badge variant="primary" size="md">Medium</Badge>
          <Badge variant="primary" size="lg">Large</Badge>
        </div>
      </div>

      <div className="space-y-2">
        <span className="form-label">Rounded</span>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Badge variant="info" rounded="sm">sm</Badge>
          <Badge variant="info" rounded="md">md</Badge>
          <Badge variant="info" rounded="lg">lg</Badge>
          <Badge variant="info" rounded="xl">xl</Badge>
          <Badge variant="info" rounded="full">full</Badge>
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
      <Badge variant="success" pulse>Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="danger">Danger</Badge>
      <Badge variant="ultra" interactive>Ultra</Badge>
    </div>
  );
}`,
};
