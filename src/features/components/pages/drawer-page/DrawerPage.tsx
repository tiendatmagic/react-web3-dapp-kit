import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { useToast } from '@/core/contexts/toast.context';
import {
  Badge,
  Button,
  ButtonGroup,
  Card,
  CopyToClipboard,
  Drawer,
  Switch,
  type DrawerPosition,
  type DrawerSize,
} from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function DrawerDemo() {
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<DrawerPosition>('right');
  const [size, setSize] = useState<DrawerSize>('md');
  const [closeOnBackdrop, setCloseOnBackdrop] = useState(true);

  function openDrawer(pos: DrawerPosition) {
    setPosition(pos);
    setOpen(true);
  }

  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Drawer Positions, Sizes, Footer &amp; Backdrop
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Hỗ trợ 3 hướng (right, left, bottom), 4 kích cỡ (sm, md, lg, full), footer hành động và closeOnBackdrop.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="space-y-1.5">
          <span className="form-label">Kích cỡ (size)</span>
          <ButtonGroup
            size="sm"
            options={[
              { label: 'sm', value: 'sm' },
              { label: 'md', value: 'md' },
              { label: 'lg', value: 'lg' },
              { label: 'full', value: 'full' },
            ]}
            value={size}
            onChange={(val) => setSize(String(Array.isArray(val) ? val[0] : val) as DrawerSize)}
          />
        </div>
        <div className="pt-5">
          <Switch
            type="inline"
            checked={closeOnBackdrop}
            onChange={setCloseOnBackdrop}
            label="closeOnBackdrop"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5">
        <Button variant="primary" size="sm" onClick={() => openDrawer('right')}>
          Mở Right Drawer
        </Button>
        <Button variant="outline" size="sm" onClick={() => openDrawer('left')}>
          Mở Left Drawer
        </Button>
        <Button variant="outline" size="sm" onClick={() => openDrawer('bottom')}>
          Mở Bottom Sheet
        </Button>
      </div>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        position={position}
        size={size}
        closeOnBackdrop={closeOnBackdrop}
        title="Chi tiết giao dịch"
        subtitle={`Vị trí: ${position} · Kích cỡ: ${size}`}
        footer={
          <div className="flex w-full justify-end gap-2">
            <Button variant="cancel" size="sm" onClick={() => setOpen(false)}>
              Đóng
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                showToast('Đang mở trình khám phá khối (Explorer)...', 'info');
                setOpen(false);
              }}
            >
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
              Xem Explorer
            </Button>
          </div>
        }
      >
        <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Trạng thái</span>
            <Badge variant="success" size="sm">Confirmed</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Mã giao dịch</span>
            <CopyToClipboard text="0x9f86d081884c7d659a2feaa0c55ad015" label="0x9f86...d015" size="sm" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Mạng</span>
            <span className="font-bold text-slate-800 dark:text-slate-100">BNB Smart Chain</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Phí gas</span>
            <span className="font-mono font-bold">0.00042 BNB</span>
          </div>
          <p className="rounded-xl bg-slate-100 p-3 text-xs text-slate-500 dark:bg-slate-800/70 dark:text-slate-400">
            Nhấn Escape để đóng Drawer bất kỳ lúc nào. closeOnBackdrop hiện đang là{' '}
            <strong>{String(closeOnBackdrop)}</strong>.
          </p>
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
      <Button variant="primary" onClick={() => setOpen(true)}>Mở Drawer</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        position="right"
        size="md"
        title="Chi tiết giao dịch"
        subtitle="BNB Smart Chain"
        footer={<Button variant="outline" size="sm" onClick={() => setOpen(false)}>Đóng</Button>}
      >
        <p className="text-sm text-slate-600">Nội dung bên trong Drawer.</p>
      </Drawer>
    </>
  );
}`,
};
