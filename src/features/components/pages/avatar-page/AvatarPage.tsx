import { User } from 'lucide-react';
import { Avatar, Card } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function AvatarDemo() {
  const stack = [
    { name: 'Satoshi Nakamoto', status: 'online' as const },
    { name: 'Vitalik Buterin', status: 'busy' as const },
    { name: 'Elena Rostova', status: 'away' as const },
    { name: 'Marcus Vance', status: 'online' as const },
    { name: 'Alice Nguyen', status: 'offline' as const },
    { name: 'Bob Tran', status: 'online' as const },
  ];

  return (
    <Card className="space-y-6">
      <div>
        <h4 className="mb-1 flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
          <User className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
          Avatar &amp; Avatar Group Stack
        </h4>
        <p className="text-xs text-slate-400 dark:text-slate-500">
          Rê chuột để xem hiệu ứng spring motion 500ms chống giật biên.
        </p>
      </div>

      <div className="space-y-4">
        <span className="form-label">Single Avatar (5 kích cỡ &amp; 4 trạng thái)</span>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
          <Avatar size="xs" name="Satoshi Nakamoto" status="online" />
          <Avatar size="sm" name="Vitalik Buterin" status="busy" />
          <Avatar size="md" name="Elena Rostova" status="away" />
          <Avatar size="lg" name="React Web3" status="online" />
          <Avatar size="xl" name="Marcus Vance" status="offline" />
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <Avatar size="xs" shape="square" name="Satoshi Nakamoto" status="online" />
          <Avatar size="sm" shape="square" name="Vitalik Buterin" status="busy" />
          <Avatar size="md" shape="square" name="Elena Rostova" status="away" />
          <Avatar size="lg" shape="square" name="React Web3" status="online" />
          <Avatar size="xl" shape="square" name="Marcus Vance" status="offline" />
        </div>
      </div>

      <div className="space-y-3">
        <span className="form-label">Avatar Group Stack</span>
        <div className="flex flex-col gap-3 pt-1">
          <Avatar avatars={stack} max={4} size="md" />
          <Avatar avatars={stack} max={3} size="lg" shape="square" showStatusInStack />
        </div>
      </div>
    </Card>
  );
}

export const avatarDemoEntry: ComponentDemoEntry = {
  fileName: 'AvatarDemo.tsx',
  Demo: AvatarDemo,
  code: `import { Avatar } from '@/shared/components';

export function AvatarDemo() {
  return (
    <div className="space-y-4">
      <Avatar name="React Web3" size="lg" status="online" />
      <Avatar
        avatars={[{ name: 'Alice' }, { name: 'Bob' }, { name: 'Carol' }, { name: 'Dave' }]}
        max={3}
        size="md"
      />
    </div>
  );
}`,
};
