import { useState } from 'react';
import { useToast } from '@/core/contexts/toast.context';
import {
  Avatar,
  Badge,
  Button,
  ButtonGroup,
  Card,
  CopyToClipboard,
  Popover,
  type PopoverWidth,
} from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function PopoverDemo() {
  const { showToast } = useToast();
  const [width, setWidth] = useState<PopoverWidth>('sm');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [lastAction, setLastAction] = useState('Chưa có thao tác');

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            4 Hướng Placement, Width &amp; showClose
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Thử các hướng top / bottom / left / right, độ rộng auto / sm / md / lg và offset tùy chỉnh.
          </p>
        </div>

        <div className="space-y-1.5">
          <span className="form-label">Độ rộng panel (width)</span>
          <ButtonGroup
            size="sm"
            options={[
              { label: 'auto', value: 'auto' },
              { label: 'sm', value: 'sm' },
              { label: 'md', value: 'md' },
              { label: 'lg', value: 'lg' },
            ]}
            value={width}
            onChange={(val) => setWidth(String(Array.isArray(val) ? val[0] : val) as PopoverWidth)}
          />
        </div>

        <div className="flex flex-wrap gap-2.5 pt-1">
          {(['top', 'bottom', 'left', 'right'] as const).map((placement) => (
            <Popover
              key={placement}
              placement={placement}
              width={width}
              offset={12}
              showClose
              title={`Popover (${placement})`}
              description={`width="${width}" · offset=12px`}
              content={
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Nội dung nổi tự động căn chỉnh hướng mở và giới hạn chiều cao theo viewport.
                </p>
              }
            >
              <Button size="sm" variant="outline">
                {placement}
              </Button>
            </Popover>
          ))}
        </div>
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Rich Content, Hover Trigger &amp; Controlled
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Profile card kèm CopyToClipboard, trigger hover, trạng thái disabled và xác nhận controlled.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Popover
            trigger="hover"
            placement="top"
            width="sm"
            content={
              <div className="flex items-center gap-3">
                <Avatar name="Treasury" size="md" status="online" />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-800 dark:text-white">treasury.eth</div>
                  <CopyToClipboard text="0x7a52...2222" label="0x7a52...2222" size="sm" />
                </div>
              </div>
            }
          >
            <Button size="sm" variant="secondary">Hover Profile</Button>
          </Popover>

          <Popover
            open={confirmOpen}
            onOpenChange={setConfirmOpen}
            closeOnOutsideClick={false}
            width="sm"
            title="Thu hồi quyền token?"
            description="Ví dụ Popconfirm điều khiển bằng open/onOpenChange (closeOnOutsideClick=false)."
            content={
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  size="sm"
                  variant="cancel"
                  onClick={() => {
                    setConfirmOpen(false);
                    setLastAction('Đã hủy thu hồi');
                  }}
                >
                  Hủy
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => {
                    setConfirmOpen(false);
                    setLastAction('Đã xác nhận thu hồi');
                    showToast('Đã thu hồi quyền chi tiêu!', 'warning');
                  }}
                >
                  Xác nhận
                </Button>
              </div>
            }
          >
            <Button size="sm" variant="danger-light">Controlled Confirm</Button>
          </Popover>

          <Popover disabled content="Không thể mở">
            <Button size="sm" variant="outline" disabled>Disabled</Button>
          </Popover>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>Trạng thái:</span>
          <Badge variant="neutral" size="sm">{lastAction}</Badge>
        </div>
      </Card>
    </div>
  );
}

export const popoverDemoEntry: ComponentDemoEntry = {
  fileName: 'PopoverDemo.tsx',
  Demo: PopoverDemo,
  code: `import { Button, Popover } from '@/shared/components';

export function PopoverDemo() {
  return (
    <Popover
      placement="bottom"
      width="sm"
      offset={10}
      showClose
      title="Thông tin nhanh"
      description="Hiển thị nội dung nổi trực tiếp."
      content={<p className="text-xs text-slate-500">Hỗ trợ click và hover trigger.</p>}
    >
      <Button variant="outline">Mở Popover</Button>
    </Popover>
  );
}`,
};
