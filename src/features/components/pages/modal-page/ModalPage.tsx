import { useState } from 'react';
import { useToast } from '@/core/contexts/toast.context';
import { Button, Card, ConfirmModal, Modal, type ModalSize } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function ModalDemo() {
  const [size, setSize] = useState<ModalSize | null>(null);
  const [confirmVariant, setConfirmVariant] = useState<'primary' | 'danger' | null>(null);
  const { showToast } = useToast();

  return (
    <Card className="space-y-5">
      <div className="space-y-2">
        <span className="form-label">Modal Sizes</span>
        <div className="flex flex-wrap gap-2.5 pt-1">
          {(['sm', 'md', 'lg', 'xl'] as ModalSize[]).map((s) => (
            <Button key={s} variant="outline" size="sm" onClick={() => setSize(s)}>
              Open {s.toUpperCase()} Modal
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <span className="form-label">ConfirmModal Variants</span>
        <div className="flex flex-wrap gap-2.5 pt-1">
          <Button variant="primary" size="sm" onClick={() => setConfirmVariant('primary')}>
            Confirm Primary
          </Button>
          <Button variant="danger" size="sm" onClick={() => setConfirmVariant('danger')}>
            Confirm Danger
          </Button>
        </div>
      </div>

      <Modal open={size !== null} onClose={() => setSize(null)} title={`Wallet Settings (${size?.toUpperCase() ?? ''})`} size={size ?? 'md'}>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Cấu hình mức trượt giá, RPC dự phòng và thông báo giao dịch ngay trong hộp thoại zoom-in.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="cancel" onClick={() => setSize(null)}>Đóng</Button>
          <Button
            variant="primary"
            onClick={() => {
              setSize(null);
              showToast('Đã lưu cài đặt', 'success');
            }}
          >
            Lưu thay đổi
          </Button>
        </div>
      </Modal>

      <ConfirmModal
        open={confirmVariant !== null}
        onClose={() => setConfirmVariant(null)}
        onConfirm={() => {
          const v = confirmVariant;
          setConfirmVariant(null);
          showToast(v === 'danger' ? 'Đã xóa địa chỉ đã lưu' : 'Đã xác nhận thao tác', v === 'danger' ? 'warning' : 'success');
        }}
        title={confirmVariant === 'danger' ? 'Xóa địa chỉ khỏi danh bạ?' : 'Xác nhận gửi giao dịch?'}
        description={
          confirmVariant === 'danger'
            ? 'Thao tác này sẽ xóa địa chỉ khỏi bộ nhớ trình duyệt.'
            : 'Bạn sắp thực hiện một yêu cầu ký xác nhận trên ví.'
        }
        confirmVariant={confirmVariant ?? 'primary'}
      />
    </Card>
  );
}

export const modalDemoEntry: ComponentDemoEntry = {
  fileName: 'ModalDemo.tsx',
  Demo: ModalDemo,
  code: `import { useState } from 'react';
import { Button, ConfirmModal, Modal } from '@/shared/components';

export function ModalDemo() {
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <Button variant="danger" onClick={() => setConfirmOpen(true)}>Confirm</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Wallet Settings" size="md">
        <p className="text-sm text-slate-500">Modal content goes here.</p>
      </Modal>
      <ConfirmModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => setConfirmOpen(false)}
        title="Remove address?"
        confirmVariant="danger"
      />
    </>
  );
}`,
};
