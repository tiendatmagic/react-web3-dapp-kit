import { useState } from 'react';
import { useToast, type ToastType } from '@/core/contexts/toast.context';
import {
  Button,
  ButtonGroup,
  Card,
  Input,
  Switch,
  TabGroup,
} from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function ToastDemo() {
  const { showToast, updateToast, dismissToast } = useToast();
  const [customType, setCustomType] = useState<ToastType>('info');
  const [durationMs, setDurationMs] = useState<number>(4000);
  const [persistent, setPersistent] = useState(false);
  const [customMsg, setCustomMsg] = useState('Đã đồng bộ số dư từ 7 mạng EVM.');
  const [customTxHash, setCustomTxHash] = useState('');
  const [lastPersistentId, setLastPersistentId] = useState<number | null>(null);

  function triggerPendingFlow() {
    const id = showToast('Đang chờ xác nhận giao dịch trên chuỗi...', 'pending', 10000, {
      persistent: true,
    });
    window.setTimeout(() => {
      updateToast(id, {
        message: 'Giao dịch đã xác nhận thành công!',
        type: 'success',
        duration: 4500,
        persistent: false,
        txHash: '0x9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
        explorerUrl: 'https://bscscan.com',
        explorerLabel: 'BscScan',
      });
    }, 1800);
  }

  function triggerPersistent() {
    const id = showToast('Toast cố định (persistent=true). Nhấn Dismiss hoặc nút X để đóng.', 'warning', 0, {
      persistent: true,
    });
    setLastPersistentId(id);
  }

  function triggerStack() {
    showToast('1/3: Đang kết nối RPC node...', 'info', 3500);
    window.setTimeout(() => showToast('2/3: Đã ký thông điệp EIP-712', 'warning', 4000), 250);
    window.setTimeout(() => showToast('3/3: Swap hoàn tất!', 'success', 4500), 500);
  }

  function triggerCustom() {
    const id = showToast(
      customMsg.trim() || 'Thông báo tùy chỉnh',
      customType,
      durationMs,
      {
        persistent,
        txHash: customTxHash.trim() || undefined,
        explorerUrl: customTxHash.trim() ? 'https://bscscan.com' : undefined,
        explorerLabel: customTxHash.trim() ? 'BscScan' : undefined,
      },
    );
    if (persistent) setLastPersistentId(id);
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Preset Variants &amp; Web3 Flow
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Đủ 5 loại toast, luồng updateToast (pending → success), persistent và dismissToast.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Button size="sm" variant="primary" onClick={() => showToast('Giao dịch đã xác nhận!', 'success')}>
            Success
          </Button>
          <Button size="sm" variant="danger" onClick={() => showToast('Giao dịch bị từ chối.', 'error')}>
            Error
          </Button>
          <Button size="sm" variant="secondary" onClick={() => showToast('Phí gas đang tăng cao.', 'warning')}>
            Warning
          </Button>
          <Button size="sm" variant="outline" onClick={() => showToast('Đã sao chép địa chỉ ví.', 'info')}>
            Info
          </Button>
          <Button size="sm" variant="outline" onClick={() => showToast('Đang phát giao dịch...', 'pending')}>
            Pending
          </Button>
        </div>

        <div className="space-y-2.5">
          <span className="form-label">Tương tác nâng cao</span>
          <div className="flex flex-wrap gap-2.5">
            <Button size="sm" variant="primary" onClick={triggerPendingFlow}>
              Pending → Success (updateToast)
            </Button>
            <Button size="sm" variant="outline" onClick={triggerStack}>
              Trigger Stack (3)
            </Button>
            <Button size="sm" variant="secondary" onClick={triggerPersistent}>
              Persistent Toast
            </Button>
            <Button
              size="sm"
              variant="danger-light"
              disabled={lastPersistentId === null}
              onClick={() => {
                if (lastPersistentId !== null) {
                  dismissToast(lastPersistentId);
                  setLastPersistentId(null);
                }
              }}
            >
              dismissToast(id)
            </Button>
          </div>
        </div>
      </Card>

      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Custom Toast Builder
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Tùy chọn type, durationMs, persistent, message và txHash để kiểm thử trực tiếp.
          </p>
        </div>

        <div className="space-y-2">
          <span className="form-label">Loại thông báo</span>
          <TabGroup
            size="sm"
            options={[
              { value: 'info', label: 'Info' },
              { value: 'success', label: 'Success' },
              { value: 'warning', label: 'Warning' },
              { value: 'error', label: 'Error' },
              { value: 'pending', label: 'Pending' },
            ]}
            value={customType}
            onChange={(val) => setCustomType(val as ToastType)}
          />
        </div>

        <div className="space-y-2">
          <span className="form-label">Thời lượng (durationMs)</span>
          <div className="flex flex-wrap items-center gap-4">
            <ButtonGroup
              size="sm"
              options={[
                { label: '2s', value: 2000 },
                { label: '4s', value: 4000 },
                { label: '6s', value: 6000 },
              ]}
              value={durationMs}
              onChange={(val) => setDurationMs(Number(Array.isArray(val) ? val[0] : val))}
            />
            <Switch
              type="inline"
              checked={persistent}
              onChange={setPersistent}
              label="persistent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input
            label="Nội dung"
            value={customMsg}
            onChange={(e) => setCustomMsg(e.target.value)}
          />
          <Input
            label="Tx Hash (tùy chọn)"
            placeholder="0x..."
            value={customTxHash}
            onChange={(e) => setCustomTxHash(e.target.value)}
          />
        </div>

        <Button variant="primary" onClick={triggerCustom}>
          Gửi Toast tùy chỉnh
        </Button>
      </Card>
    </div>
  );
}

export const toastDemoEntry: ComponentDemoEntry = {
  fileName: 'ToastDemo.tsx',
  Demo: ToastDemo,
  code: `import { useToast } from '@/core/contexts/toast.context';
import { Button } from '@/shared/components';

export function ToastDemo() {
  const { showToast, updateToast } = useToast();

  function handleSend() {
    const id = showToast('Đang xác nhận...', 'pending', 10000, { persistent: true });
    setTimeout(() => {
      updateToast(id, {
        message: 'Hoàn tất!',
        type: 'success',
        persistent: false,
        txHash: '0x9f86...0a08',
        explorerUrl: 'https://bscscan.com',
      });
    }, 1500);
  }

  return <Button variant="primary" onClick={handleSend}>Gửi giao dịch</Button>;
}`,
};
