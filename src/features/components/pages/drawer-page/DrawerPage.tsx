import { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Sidebar as SidebarIcon } from 'lucide-react';
import { Alert, Badge, Button, Card, Drawer, KeyValueList, type DrawerPosition } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function DrawerDemo() {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<DrawerPosition>('right');

  function openAt(pos: DrawerPosition) {
    setPosition(pos);
    setOpen(true);
  }

  return (
    <Card className="space-y-4">
      <div>
        <h4 className="mb-1 flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
          <SidebarIcon className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
          Slide-over Drawer
        </h4>
        <p className="text-xs text-slate-400 dark:text-slate-500">
          Hỗ trợ trượt từ cạnh phải, trái hoặc đáy kèm phím Escape.
        </p>
      </div>

      <div className="flex flex-wrap gap-2.5 rounded-xl border border-slate-200/50 bg-slate-100/50 p-4 dark:border-slate-800/50 dark:bg-slate-950/40">
        <Button variant="primary" size="md" onClick={() => openAt('right')}>
          <ChevronRight className="h-4 w-4" strokeWidth={2.2} />
          Mở bên phải
        </Button>
        <Button variant="cancel" size="md" onClick={() => openAt('left')}>
          <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
          Mở bên trái
        </Button>
        <Button variant="cancel" size="md" onClick={() => openAt('bottom')}>
          <ChevronDown className="h-4 w-4" strokeWidth={2.2} />
          Mở từ đáy
        </Button>
      </div>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        position={position}
        size="md"
        title="Chi tiết giao dịch"
        subtitle="BSC Mainnet · Block #41820411"
      >
        <div className="space-y-4">
          <Alert type="success" variant="soft" title="Đã xác nhận">
            Giao dịch chuyển token hoàn tất thành công.
          </Alert>
          <KeyValueList
            items={[
              { label: 'From', value: <span className="font-mono text-xs">0x71C7...976F</span> },
              { label: 'To', value: <span className="font-mono text-xs">0x88F1...11A2</span> },
              { label: 'Amount', value: <Badge variant="primary">1.50 BNB</Badge> },
              { label: 'Gas Fee', value: '0.00042 BNB ($0.25)' },
            ]}
          />
        </div>
      </Drawer>
    </Card>
  );
}

export const drawerDemoEntry: ComponentDemoEntry = {
  fileName: 'DrawerDemo.tsx',
  Demo: DrawerDemo,
  code: `import { useState } from 'react';
import { Button, Drawer } from '@/shared/components';

export function DrawerDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Drawer</Button>
      <Drawer open={open} onClose={() => setOpen(false)} title="Details" position="right">
        <p className="text-sm text-slate-500">Drawer body content.</p>
      </Drawer>
    </>
  );
}`,
};
