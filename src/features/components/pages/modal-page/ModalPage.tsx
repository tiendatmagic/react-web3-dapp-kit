import { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  ConfirmModal,
  Input,
  Modal,
  Switch,
  type ModalSize,
} from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

interface ModalResult {
  action: string;
  status: 'confirmed' | 'cancelled' | 'submitted';
  timestamp: string;
  payload?: string;
}

function ModalDemo() {
  const [sizeModal, setSizeModal] = useState<ModalSize | null>(null);
  const [showHeader, setShowHeader] = useState(true);
  const [closeOnBackdrop, setCloseOnBackdrop] = useState(true);

  const [formOpen, setFormOpen] = useState(false);
  const [walletLabel, setWalletLabel] = useState('Quỹ Treasury');
  const [walletAddr, setWalletAddr] = useState('0x7a52...2222');

  const [primaryConfirm, setPrimaryConfirm] = useState(false);
  const [secondaryConfirm, setSecondaryConfirm] = useState(false);
  const [dangerConfirm, setDangerConfirm] = useState(false);
  const [confirmWord, setConfirmWord] = useState('');
  const [asyncLoading, setAsyncLoading] = useState(false);

  const [lastResult, setLastResult] = useState<ModalResult | null>(null);

  function recordResult(action: string, status: ModalResult['status'], payload?: string) {
    setLastResult({
      action,
      status,
      timestamp: new Date().toLocaleTimeString(),
      payload,
    });
  }

  function handleAsyncPrimaryConfirm() {
    setAsyncLoading(true);
    window.setTimeout(() => {
      setAsyncLoading(false);
      setPrimaryConfirm(false);
      recordResult('Quick Confirm (Primary)', 'confirmed', '{"asyncMs":1200}');
    }, 1200);
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Standard Modal Sizes
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Thử đủ 4 kích cỡ sm / md / lg / xl kèm showHeader và closeOnBackdrop.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['sm', 'md', 'lg', 'xl'] as ModalSize[]).map((size) => (
              <Button key={size} size="sm" variant="outline" onClick={() => setSizeModal(size)}>
                size=&quot;{size}&quot;
              </Button>
            ))}
          </div>
          <div className="space-y-2.5 pt-1">
            <Switch
              type="inline"
              checked={showHeader}
              onChange={setShowHeader}
              label="showHeader"
            />
            <Switch
              type="inline"
              checked={closeOnBackdrop}
              onChange={setCloseOnBackdrop}
              label="closeOnBackdrop"
            />
          </div>
        </Card>

        <Card className="space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Form Modal trả Payload
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Thu thập dữ liệu biểu mẫu trong Modal và ghi nhận kết quả JSON khi lưu.
            </p>
          </div>
          <Button variant="primary" onClick={() => setFormOpen(true)}>
            Mở Form thêm ví
          </Button>
        </Card>

        <Card className="space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              ConfirmModal (Variants &amp; Guard)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Primary có async loading, Secondary tùy biến nhãn, Danger yêu cầu nhập DELETE.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="primary" onClick={() => setPrimaryConfirm(true)}>
              Primary (Async)
            </Button>
            <Button size="sm" variant="secondary" onClick={() => setSecondaryConfirm(true)}>
              Secondary
            </Button>
            <Button size="sm" variant="danger" onClick={() => setDangerConfirm(true)}>
              Danger (Guard)
            </Button>
          </div>
        </Card>
      </div>

      <Card className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Kết quả thao tác gần nhất
          </h2>
          {lastResult && (
            <Badge variant={lastResult.status === 'cancelled' ? 'neutral' : 'success'} size="sm">
              {lastResult.status} · {lastResult.timestamp}
            </Badge>
          )}
        </div>
        <div className="rounded-lg bg-slate-100 px-3.5 py-3 font-mono text-xs text-slate-600 dark:bg-slate-950/50 dark:text-slate-300">
          {lastResult
            ? `${lastResult.action}${lastResult.payload ? ` → ${lastResult.payload}` : ''}`
            : 'Chưa có thao tác nào. Hãy mở một Modal hoặc ConfirmModal ở trên.'}
        </div>
      </Card>

      <Modal
        open={sizeModal !== null}
        onClose={() => setSizeModal(null)}
        size={sizeModal ?? 'md'}
        showHeader={showHeader}
        closeOnBackdrop={closeOnBackdrop}
        title={`Modal size="${sizeModal}"`}
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Nội dung mẫu với showHeader={String(showHeader)} và closeOnBackdrop={String(closeOnBackdrop)}.
            Nhấn Escape hoặc nút bên dưới để đóng.
          </p>
          <div className="flex justify-end">
            <Button variant="primary" size="sm" onClick={() => setSizeModal(null)}>
              Đóng
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          recordResult('Form Modal', 'cancelled');
        }}
        title="Thêm địa chỉ ví mới"
        size="md"
      >
        <div className="space-y-4">
          <Input label="Tên gợi nhớ" value={walletLabel} onChange={(e) => setWalletLabel(e.target.value)} />
          <Input label="Địa chỉ ví" value={walletAddr} onChange={(e) => setWalletAddr(e.target.value)} />
          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="cancel"
              size="sm"
              onClick={() => {
                setFormOpen(false);
                recordResult('Form Modal', 'cancelled');
              }}
            >
              Hủy
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setFormOpen(false);
                recordResult(
                  'Form Modal',
                  'submitted',
                  JSON.stringify({ label: walletLabel, address: walletAddr }),
                );
              }}
            >
              Lưu ví
            </Button>
          </div>
        </div>
      </Modal>

      <ConfirmModal
        open={primaryConfirm}
        onClose={() => {
          if (asyncLoading) return;
          setPrimaryConfirm(false);
          recordResult('Quick Confirm (Primary)', 'cancelled');
        }}
        onConfirm={handleAsyncPrimaryConfirm}
        title="Xác nhận thực thi giao dịch?"
        description="Hệ thống sẽ mô phỏng quá trình xử lý bất đồng bộ (loading=true) trong 1.2 giây."
        confirmText="Thực thi ngay"
        cancelText="Để sau"
        confirmVariant="primary"
        loading={asyncLoading}
        size="md"
      />

      <ConfirmModal
        open={secondaryConfirm}
        onClose={() => {
          setSecondaryConfirm(false);
          recordResult('Secondary Confirm', 'cancelled');
        }}
        onConfirm={() => {
          setSecondaryConfirm(false);
          recordResult('Secondary Confirm', 'confirmed');
        }}
        title="Lưu bản nháp cấu hình?"
        description="Cấu hình sẽ được lưu cục bộ để bạn tiếp tục chỉnh sửa sau."
        confirmText="Lưu nháp"
        cancelText="Đóng"
        confirmVariant="secondary"
        size="sm"
      />

      <ConfirmModal
        open={dangerConfirm}
        onClose={() => {
          setDangerConfirm(false);
          setConfirmWord('');
          recordResult('Danger Confirm', 'cancelled');
        }}
        onConfirm={() => {
          setDangerConfirm(false);
          setConfirmWord('');
          recordResult('Danger Confirm', 'confirmed', '{"phrase":"DELETE"}');
        }}
        title="Xóa dữ liệu cục bộ?"
        description="Nhập đúng chữ DELETE bên dưới để mở khóa nút xác nhận (confirmDisabled)."
        confirmText="Xóa vĩnh viễn"
        cancelText="Hủy bỏ"
        confirmVariant="danger"
        confirmDisabled={confirmWord !== 'DELETE'}
        size="md"
      >
        <Input
          placeholder="Nhập DELETE..."
          value={confirmWord}
          onChange={(e) => setConfirmWord(e.target.value)}
        />
      </ConfirmModal>
    </div>
  );
}

export const modalDemoEntry: ComponentDemoEntry = {
  fileName: 'ModalDemo.tsx',
  Demo: ModalDemo,
  code: `import { useState } from 'react';
import { Button, ConfirmModal, Input, Modal } from '@/shared/components';

export function ModalDemo() {
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [phrase, setPhrase] = useState('');

  return (
    <div className="flex gap-2">
      <Button variant="outline" onClick={() => setOpen(true)}>Mở Modal</Button>
      <Button variant="danger" onClick={() => setConfirmOpen(true)}>Xác nhận xóa</Button>

      <Modal open={open} onClose={() => setOpen(false)} title="Chi tiết" size="md">
        <p className="text-sm text-slate-600">Nội dung hộp thoại.</p>
      </Modal>

      <ConfirmModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => setConfirmOpen(false)}
        title="Xóa dữ liệu?"
        confirmVariant="danger"
        confirmDisabled={phrase !== 'DELETE'}
      >
        <Input placeholder="Nhập DELETE..." value={phrase} onChange={(e) => setPhrase(e.target.value)} />
      </ConfirmModal>
    </div>
  );
}`,
};
