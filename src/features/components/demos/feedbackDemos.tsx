import { useState } from 'react';
import { Copy, ExternalLink, LogOut } from 'lucide-react';
import { useToast } from '@/core/contexts/toast.context';
import {
  Alert,
  Button,
  Card,
  ConfirmModal,
  Drawer,
  DropdownMenu,
  Modal,
  Popover,
  ProgressBar,
  Skeleton,
  SkeletonLoader,
  Tooltip,
} from '@/shared/components';
import type { ComponentDemoEntry } from './types';

function AlertDemo() {
  return (
    <Card className="space-y-3">
      <Alert type="info" variant="soft" title="Information">
        Soft alert style for general hints and status updates.
      </Alert>
      <Alert type="success" variant="accent" title="Confirmed">
        Transaction was confirmed on-chain with 3 block confirmations.
      </Alert>
      <Alert type="warning" variant="bordered" title="Network Notice">
        Switch to BSC Mainnet to interact with production contracts.
      </Alert>
      <Alert type="error" variant="accent" title="Action Failed">
        Insufficient native balance to cover gas fees.
      </Alert>
    </Card>
  );
}

function ToastDemo() {
  const { showToast } = useToast();
  return (
    <Card className="flex flex-wrap gap-2.5">
      <Button variant="primary" onClick={() => showToast('Transaction confirmed!', 'success')}>
        Success Toast
      </Button>
      <Button variant="outline" onClick={() => showToast('Syncing latest blocks...', 'info')}>
        Info Toast
      </Button>
      <Button variant="secondary" onClick={() => showToast('Gas price is elevated', 'warning')}>
        Warning Toast
      </Button>
      <Button variant="danger" onClick={() => showToast('User rejected request', 'error')}>
        Error Toast
      </Button>
    </Card>
  );
}

function ModalDemo() {
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { showToast } = useToast();

  return (
    <Card className="flex flex-wrap gap-3">
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open Modal
      </Button>
      <Button variant="danger" onClick={() => setConfirmOpen(true)}>
        Open ConfirmModal
      </Button>

      <Modal open={open} onClose={() => setOpen(false)} title="Wallet Settings" size="md">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Configure transaction preferences, slippage tolerance, and RPC endpoints.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setOpen(false)}>Close</Button>
          <Button variant="primary" onClick={() => setOpen(false)}>Save</Button>
        </div>
      </Modal>

      <ConfirmModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          showToast('Item removed', 'success');
        }}
        title="Remove Saved Address?"
        description="This action removes the address from your local list."
        confirmVariant="danger"
      />
    </Card>
  );
}

function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <Card>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open Drawer
      </Button>
      <Drawer open={open} onClose={() => setOpen(false)} title="Transaction Details" position="right" size="md">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Slide-over panel supporting left, right, and bottom positions with Escape key handling.
        </p>
      </Drawer>
    </Card>
  );
}

function PopoverDemo() {
  return (
    <Card className="flex flex-wrap gap-3">
      <Popover
        trigger="click"
        placement="bottom"
        content={
          <div className="space-y-1 p-1 text-xs">
            <div className="font-extrabold text-slate-900 dark:text-white">Gas Estimate</div>
            <p className="text-slate-500 dark:text-slate-400">~0.00042 BNB ($0.25)</p>
          </div>
        }
      >
        <Button variant="outline">Click Popover</Button>
      </Popover>
    </Card>
  );
}

function DropdownMenuDemo() {
  const { showToast } = useToast();
  return (
    <Card>
      <DropdownMenu
        triggerText="Account Actions"
        items={[
          { id: 'copy', label: 'Copy Address', icon: <Copy className="h-4 w-4" /> },
          { id: 'explorer', label: 'View Explorer', icon: <ExternalLink className="h-4 w-4" /> },
          { id: 'disconnect', label: 'Disconnect', icon: <LogOut className="h-4 w-4" />, variant: 'danger' },
        ]}
        onItemClick={(item) => showToast(`Clicked: ${item.label}`, item.variant === 'danger' ? 'warning' : 'info')}
      />
    </Card>
  );
}

function TooltipDemo() {
  return (
    <Card className="flex flex-wrap gap-3">
      <Tooltip content="Top placement" placement="top">
        <Button variant="outline">Hover Top</Button>
      </Tooltip>
      <Tooltip content="Right placement" placement="right">
        <Button variant="outline">Hover Right</Button>
      </Tooltip>
      <Tooltip content="Bottom placement" placement="bottom">
        <Button variant="outline">Hover Bottom</Button>
      </Tooltip>
    </Card>
  );
}

function ProgressBarDemo() {
  return (
    <Card className="max-w-lg space-y-4">
      <ProgressBar value={75} />
      <ProgressBar value={60} size="lg" striped animated />
      <ProgressBar value={45} barClassName="bg-emerald-500" />
      <ProgressBar value={0} indeterminate />
    </Card>
  );
}

function SkeletonDemo() {
  return (
    <Card className="space-y-5">
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3.5 w-1/3" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <SkeletonLoader type="card-grid" />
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
      <Alert type="info" variant="soft" title="Information">
        General hint message.
      </Alert>
      <Alert type="success" variant="accent" title="Confirmed">
        Transaction confirmed on-chain.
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
import { Button, Modal } from '@/shared/components';

export function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Wallet Settings">
        <p className="text-sm text-slate-500">Modal content goes here.</p>
      </Modal>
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
      content={<div className="p-1 text-xs">Gas estimate: ~0.00042 BNB</div>}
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
      items={[
        { id: 'copy', label: 'Copy Address', icon: <Copy className="h-4 w-4" /> },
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
