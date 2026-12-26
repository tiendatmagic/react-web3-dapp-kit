import { useState } from 'react';
import {
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  LogOut,
  RotateCcw,
  Settings,
  Shield,
  Sidebar as SidebarIcon,
} from 'lucide-react';
import { useToast } from '@/core/contexts/toast.context';
import {
  Alert,
  Badge,
  Button,
  Card,
  ConfirmModal,
  Drawer,
  DropdownMenu,
  KeyValueList,
  Modal,
  Popover,
  ProgressBar,
  Skeleton,
  SkeletonLoader,
  TabGroup,
  Tooltip,
  type DrawerPosition,
  type ModalSize,
  type SkeletonPreset,
} from '@/shared/components';
import type { ComponentDemoEntry } from './types';

function AlertDemo() {
  const [resetKey, setResetKey] = useState(0);
  const [closedCount, setClosedCount] = useState(0);
  const handleDismiss = () => setClosedCount((prev) => prev + 1);

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
            <Bell className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
            Inline Alerts (Soft · Accent · Bordered)
          </h4>
          <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">
            Nhấn nút đóng trên từng thông báo để kiểm tra hiệu ứng thu gọn.
          </p>
        </div>
        {closedCount > 0 && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setResetKey((k) => k + 1);
              setClosedCount(0);
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.2} />
            Khôi phục ({closedCount})
          </Button>
        )}
      </div>

      <div key={resetKey} className="space-y-3">
        <Alert type="info" variant="soft" title="Thông tin mạng lưới" dismissible onClose={handleDismiss}>
          Bạn đang xem dữ liệu mẫu ở chế độ trình diễn giao diện.
        </Alert>
        <Alert type="success" variant="accent" title="Giao dịch hoàn tất" dismissible onClose={handleDismiss}>
          Giao dịch đã được xác nhận on-chain với 3 block confirmations.
        </Alert>
        <Alert type="warning" variant="bordered" title="Lưu ý chuyển mạng" dismissible onClose={handleDismiss}>
          Hãy kiểm tra đúng mạng BSC Mainnet trước khi tương tác contract sản xuất.
        </Alert>
        <Alert type="error" variant="accent" title="Giao dịch thất bại" dismissible onClose={handleDismiss}>
          Số dư token gốc không đủ để thanh toán phí gas.
        </Alert>
      </div>
    </Card>
  );
}

function ToastDemo() {
  const { showToast } = useToast();
  return (
    <Card className="space-y-4">
      <div className="space-y-1">
        <span className="form-label">Loại thông báo nhanh (Toast)</span>
        <div className="flex flex-wrap gap-2.5 pt-1">
          <Button variant="primary" onClick={() => showToast('Giao dịch đã được xác nhận!', 'success')}>
            Success Toast
          </Button>
          <Button variant="outline" onClick={() => showToast('Đang đồng bộ block mới nhất...', 'info')}>
            Info Toast
          </Button>
          <Button variant="secondary" onClick={() => showToast('Phí gas đang tăng cao', 'warning')}>
            Warning Toast
          </Button>
          <Button variant="danger" onClick={() => showToast('Người dùng đã từ chối yêu cầu', 'error')}>
            Error Toast
          </Button>
        </div>
      </div>

      <div className="space-y-1 pt-2">
        <span className="form-label">Toast giao dịch kèm Tx Hash</span>
        <div className="pt-1">
          <Button
            variant="outline"
            onClick={() =>
              showToast('Đã gửi giao dịch chuyển 100 USDT', 'info', undefined, {
                txHash: '0x8a4f92c1e6b3d4a5f7890123456789abcdef0123456789abcdef0123456792c1',
                explorerUrl: 'https://bscscan.com',
                explorerLabel: 'BscScan',
              })
            }
          >
            Trigger Tx Toast
          </Button>
        </div>
      </div>
    </Card>
  );
}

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

function PopoverDemo() {
  return (
    <Card className="space-y-5">
      <div className="space-y-2">
        <span className="form-label">4 hướng mở (Click Trigger)</span>
        <div className="flex flex-wrap gap-2.5 pt-1">
          {(['top', 'bottom', 'left', 'right'] as const).map((placement) => (
            <Popover
              key={placement}
              trigger="click"
              placement={placement}
              content={
                <div className="space-y-1 text-xs">
                  <div className="font-extrabold text-slate-900 dark:text-white">
                    Gas Estimate ({placement})
                  </div>
                  <p className="text-slate-500 dark:text-slate-400">~0.00042 BNB ($0.25)</p>
                </div>
              }
            >
              <Button variant="outline" size="sm">
                Click {placement}
              </Button>
            </Popover>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Popover
          trigger="hover"
          placement="top"
          content={<div className="text-xs">Hiển thị tức thì khi rê chuột qua nút.</div>}
        >
          <Button variant="secondary" size="sm">
            Hover Popover
          </Button>
        </Popover>

        <Popover
          trigger="click"
          placement="bottom"
          title="Thông tin mạng lưới"
          description="Chi tiết RPC và phí gas ước tính."
          showClose
          content={
            <div className="space-y-1.5 text-xs">
              <div>Chain ID: <strong className="font-mono">56</strong></div>
              <div>Explorer: <strong>bscscan.com</strong></div>
            </div>
          }
        >
          <Button variant="primary" size="sm">
            Popover có Title &amp; Close
          </Button>
        </Popover>
      </div>
    </Card>
  );
}

function DropdownMenuDemo() {
  const { showToast } = useToast();
  const items = [
    { id: 'copy', label: 'Sao chép địa chỉ', icon: <Copy className="h-4 w-4" />, shortcut: 'Ctrl+C' },
    { id: 'explorer', label: 'Xem trên Explorer', icon: <ExternalLink className="h-4 w-4" /> },
    { id: 'settings', label: 'Cài đặt ví', icon: <Settings className="h-4 w-4" /> },
    { id: 'sep', divider: true },
    { id: 'security', label: 'Kiểm tra bảo mật', icon: <Shield className="h-4 w-4" />, badge: 'OK', badgeVariant: 'success' as const },
    { id: 'disconnect', label: 'Ngắt kết nối', icon: <LogOut className="h-4 w-4" />, variant: 'danger' as const },
  ];

  return (
    <Card className="flex flex-wrap items-center gap-3">
      <DropdownMenu
        triggerText="Account Actions"
        placement="bottom-left"
        header={{ title: 'React Web3 Wallet', subtitle: '0x71C7...976F' }}
        items={items}
        onItemClick={(item) =>
          showToast(`Đã chọn: ${item.label}`, item.variant === 'danger' ? 'warning' : 'info')
        }
      />

      <DropdownMenu
        triggerText="Align Right"
        triggerVariant="outline"
        placement="bottom-right"
        items={items}
        onItemClick={(item) => showToast(`Menu: ${item.label}`, 'info')}
      />
    </Card>
  );
}

function TooltipDemo() {
  return (
    <Card className="space-y-4">
      <span className="form-label">4 vị trí hiển thị (Placement)</span>
      <div className="flex flex-wrap gap-2.5 pt-1">
        <Tooltip content="Chú thích phía trên" placement="top">
          <Button variant="cancel" size="sm">Top</Button>
        </Tooltip>
        <Tooltip content="Chú thích phía dưới" placement="bottom">
          <Button variant="cancel" size="sm">Bottom</Button>
        </Tooltip>
        <Tooltip content="Chú thích bên trái" placement="left">
          <Button variant="cancel" size="sm">Left</Button>
        </Tooltip>
        <Tooltip content="Chú thích bên phải" placement="right">
          <Button variant="cancel" size="sm">Right</Button>
        </Tooltip>
        <Tooltip content="Hiện tức thì (delayMs = 0)" placement="top" delayMs={0}>
          <Button variant="outline" size="sm">Instant</Button>
        </Tooltip>
      </div>
    </Card>
  );
}

function ProgressBarDemo() {
  const [val, setVal] = useState(65);
  return (
    <Card className="max-w-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
          Progress: {val}%
        </span>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setVal((v) => Math.max(0, v - 10))}>
            -10%
          </Button>
          <Button size="sm" variant="primary" onClick={() => setVal((v) => Math.min(100, v + 10))}>
            +10%
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <ProgressBar value={val} size="sm" />
        <ProgressBar value={val} size="md" />
        <ProgressBar value={val} size="lg" striped animated />
        <ProgressBar value={val} size="md" barClassName="bg-emerald-500" />
        <ProgressBar value={0} size="md" indeterminate />
      </div>
    </Card>
  );
}

function SkeletonDemo() {
  const [preset, setPreset] = useState<SkeletonPreset>('card-grid');
  return (
    <Card className="space-y-5">
      <div className="space-y-3">
        <span className="form-label">Skeleton Primitives</span>
        <div className="flex max-w-md items-center gap-3">
          <Skeleton className="h-11 w-11 shrink-0 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-1/3" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="form-label">SkeletonLoader Presets</span>
          <div className="w-fit overflow-x-auto">
            <TabGroup
              size="sm"
              value={preset}
              onChange={(val) => setPreset(val)}
              options={[
                { value: 'card-grid', label: 'Card Grid' },
                { value: 'table', label: 'Table' },
                { value: 'dashboard', label: 'Dashboard' },
                { value: 'form', label: 'Form' },
                { value: 'list', label: 'List' },
              ]}
            />
          </div>
        </div>
        <SkeletonLoader type={preset} />
      </div>
    </Card>
  );
}

export const FEEDBACK_DEMOS: Record<string, ComponentDemoEntry> = {
  alert: {
    fileName: 'AlertDemo.tsx',
    Demo: AlertDemo,
    code: `import { Alert } from '@/shared/components';

export function AlertDemo() {
  return (
    <div className="space-y-3">
      <Alert type="info" variant="soft" title="Information" dismissible>
        General hint message.
      </Alert>
      <Alert type="success" variant="accent" title="Confirmed" dismissible>
        Transaction confirmed on-chain.
      </Alert>
      <Alert type="warning" variant="bordered" title="Warning">
        Switch to the correct EVM network.
      </Alert>
    </div>
  );
}`,
  },
  toast: {
    fileName: 'ToastDemo.tsx',
    Demo: ToastDemo,
    code: `import { useToast } from '@/core/contexts/toast.context';
import { Button } from '@/shared/components';

export function ToastDemo() {
  const { showToast } = useToast();

  return (
    <Button onClick={() => showToast('Transaction confirmed!', 'success')}>
      Show Toast
    </Button>
  );
}`,
  },
  modal: {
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
  },
  drawer: {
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
  },
  popover: {
    fileName: 'PopoverDemo.tsx',
    Demo: PopoverDemo,
    code: `import { Button, Popover } from '@/shared/components';

export function PopoverDemo() {
  return (
    <Popover
      trigger="click"
      placement="bottom"
      title="Gas Info"
      showClose
      content={<div className="text-xs">Gas estimate: ~0.00042 BNB</div>}
    >
      <Button variant="outline">Gas Info</Button>
    </Popover>
  );
}`,
  },
  'dropdown-menu': {
    fileName: 'DropdownMenuDemo.tsx',
    Demo: DropdownMenuDemo,
    code: `import { Copy, LogOut } from 'lucide-react';
import { DropdownMenu } from '@/shared/components';

export function DropdownMenuDemo() {
  return (
    <DropdownMenu
      triggerText="Actions"
      header={{ title: 'React Web3 Wallet', subtitle: '0x71C7...976F' }}
      items={[
        { id: 'copy', label: 'Copy Address', icon: <Copy className="h-4 w-4" />, shortcut: 'Ctrl+C' },
        { id: 'sep', divider: true },
        { id: 'logout', label: 'Disconnect', icon: <LogOut className="h-4 w-4" />, variant: 'danger' },
      ]}
      onItemClick={(item) => console.log(item.id)}
    />
  );
}`,
  },
  tooltip: {
    fileName: 'TooltipDemo.tsx',
    Demo: TooltipDemo,
    code: `import { Button, Tooltip } from '@/shared/components';

export function TooltipDemo() {
  return (
    <Tooltip content="Top placement" placement="top">
      <Button variant="outline">Hover me</Button>
    </Tooltip>
  );
}`,
  },
  'progress-bar': {
    fileName: 'ProgressBarDemo.tsx',
    Demo: ProgressBarDemo,
    code: `import { ProgressBar } from '@/shared/components';

export function ProgressBarDemo() {
  return (
    <div className="space-y-4">
      <ProgressBar value={75} />
      <ProgressBar value={60} size="lg" striped animated />
      <ProgressBar value={0} indeterminate />
    </div>
  );
}`,
  },
  skeleton: {
    fileName: 'SkeletonDemo.tsx',
    Demo: SkeletonDemo,
    code: `import { Skeleton, SkeletonLoader } from '@/shared/components';

export function SkeletonDemo() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-4 w-1/3" />
      <SkeletonLoader type="card-grid" />
    </div>
  );
}`,
  },
};
