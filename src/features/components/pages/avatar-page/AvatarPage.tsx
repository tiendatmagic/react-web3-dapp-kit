import { Avatar, Card, Switch } from '@/shared/components';
import { useState } from 'react';
import type { ComponentDemoEntry } from '@/features/components/types';

function makeAvatarSvg(bg1: string, bg2: string, text: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs><rect width="80" height="80" fill="url(#g)"/><circle cx="40" cy="31" r="14" fill="rgba(255,255,255,0.88)"/><path d="M16 70c4-14 14-21 24-21s20 7 24 21" fill="rgba(255,255,255,0.88)"/><text x="40" y="36" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="${bg1}">${text}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const AVATAR_IMG_1 = makeAvatarSvg('#0d9488', '#0284c7', 'AL');
const AVATAR_IMG_2 = makeAvatarSvg('#4f46e5', '#06b6d4', 'MN');
const AVATAR_IMG_3 = makeAvatarSvg('#e11d48', '#f59e0b', 'TR');

function AvatarDemo() {
  const [showStatusInStack, setShowStatusInStack] = useState(true);

  return (
    <Card className="space-y-6">
      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Avatar Sizes, Shapes, Status &amp; Image src
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Kết hợp chữ cái viết tắt (name), ảnh thật (src), 5 kích cỡ xs–xl, 2 hình dạng và 4 trạng thái hoạt động.
        </p>
      </div>

      <div className="space-y-2.5">
        <span className="form-label">5 Kích cỡ (Initials &amp; Status)</span>
        <div className="flex flex-wrap items-center gap-4">
          <Avatar size="xs" name="An" status="online" />
          <Avatar size="sm" name="Binh" status="away" />
          <Avatar size="md" name="Chau" status="busy" />
          <Avatar size="lg" name="Dung" status="offline" />
          <Avatar size="xl" name="EVM" shape="square" status="online" />
        </div>
      </div>

      <div className="space-y-2.5">
        <span className="form-label">Ảnh đại diện (src) — Circle &amp; Square</span>
        <div className="flex flex-wrap items-center gap-4">
          <Avatar size="md" src={AVATAR_IMG_1} name="Alex" status="online" />
          <Avatar size="lg" src={AVATAR_IMG_2} name="Minh" status="away" />
          <Avatar size="xl" src={AVATAR_IMG_3} name="Treasury" shape="square" status="busy" />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="form-label">Stacked Group &amp; max overflow</span>
          <Switch
            type="inline"
            checked={showStatusInStack}
            onChange={setShowStatusInStack}
            label="showStatusInStack"
          />
        </div>
        <div className="flex flex-wrap items-center gap-8">
          <Avatar
            size="md"
            max={4}
            showStatusInStack={showStatusInStack}
            avatars={[
              { src: AVATAR_IMG_1, name: 'Alex', status: 'online' },
              { src: AVATAR_IMG_2, name: 'Minh', status: 'away' },
              { name: 'Chau', status: 'busy' },
              { src: AVATAR_IMG_3, name: 'Treasury', status: 'online' },
              { name: 'Khang', status: 'offline' },
              { name: 'Linh', status: 'online' },
            ]}
          />
          <Avatar
            size="lg"
            shape="square"
            max={3}
            showStatusInStack={showStatusInStack}
            avatars={[
              { src: AVATAR_IMG_1, name: 'Validator 1', status: 'online' },
              { name: 'Validator 2', status: 'online' },
              { name: 'Validator 3', status: 'away' },
              { name: 'Validator 4', status: 'busy' },
            ]}
          />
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
    <div className="flex flex-wrap items-center gap-4">
      <Avatar size="md" src="/avatar.png" name="Alex" status="online" />
      <Avatar size="lg" name="Treasury" shape="square" status="away" />
      <Avatar
        size="md"
        max={3}
        showStatusInStack
        avatars={[
          { name: 'Alex', status: 'online' },
          { name: 'Binh', status: 'away' },
          { name: 'Chau', status: 'busy' },
          { name: 'Dung', status: 'online' },
        ]}
      />
    </div>
  );
}`,
};
