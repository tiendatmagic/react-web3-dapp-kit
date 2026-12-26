import { useState } from 'react';
import {
  Bell,
  Copy,
  Download,
  ExternalLink,
  LogOut,
  MoreHorizontal,
  Settings,
  ShieldCheck,
  Trash2,
  User,
  Wallet,
} from 'lucide-react';
import { useToast } from '@/core/contexts/toast.context';
import {
  Avatar,
  Badge,
  Card,
  DropdownMenu,
  type DropdownMenuItem,
} from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function DropdownMenuDemo() {
  const { showToast } = useToast();
  const [lastAction, setLastAction] = useState('Chưa chọn mục nào');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [showTestnet, setShowTestnet] = useState(false);
  const [activeNetwork, setActiveNetwork] = useState<string | number>('bsc');

  const profileItems: DropdownMenuItem[] = [
    { type: 'header', label: 'Tài khoản ví' },
    { id: 'profile', label: 'Hồ sơ cá nhân', icon: <User className="h-4 w-4" />, shortcut: '⌘P' },
    { id: 'wallet', label: 'Quản lý ví', icon: <Wallet className="h-4 w-4" />, badge: 'Pro', badgeVariant: 'primary' },
    { id: 'settings', label: 'Cài đặt hệ thống', icon: <Settings className="h-4 w-4" />, shortcut: '⌘,' },
    { type: 'separator' },
    { id: 'logout', label: 'Ngắt kết nối', icon: <LogOut className="h-4 w-4" />, variant: 'danger' },
  ];

  const choiceItems: DropdownMenuItem[] = [
    { type: 'header', label: 'Tùy chọn hiển thị' },
    { id: 'auto-refresh', type: 'checkbox', label: 'Tự động làm mới giá', checked: autoRefresh },
    { id: 'show-testnet', type: 'checkbox', label: 'Hiện mạng Testnet', checked: showTestnet },
    { type: 'separator' },
    { type: 'header', label: 'Mạng mặc định' },
    { id: 'net-bsc', type: 'radio', label: 'BNB Smart Chain', radioValue: 'bsc' },
    { id: 'net-eth', type: 'radio', label: 'Ethereum Mainnet', radioValue: 'eth' },
    { id: 'net-arb', type: 'radio', label: 'Arbitrum One', radioValue: 'arb' },
  ];

  const web3Items: DropdownMenuItem[] = [
    {
      id: 'copy',
      label: 'Sao chép địa chỉ',
      description: '0x7a52...2222',
      icon: <Copy className="h-4 w-4" />,
      shortcut: '⌘C',
    },
    {
      id: 'explorer',
      label: 'Xem trên Explorer',
      description: 'Mở BscScan trong tab mới',
      icon: <ExternalLink className="h-4 w-4" />,
    },
    {
      id: 'verify',
      label: 'Xác thực chữ ký',
      description: 'Kiểm tra quyền sở hữu ví',
      icon: <ShieldCheck className="h-4 w-4" />,
      variant: 'success',
      badge: 'Safe',
      badgeVariant: 'success',
    },
    {
      id: 'export',
      label: 'Xuất lịch sử CSV',
      description: 'Tạm khóa khi đang đồng bộ',
      icon: <Download className="h-4 w-4" />,
      disabled: true,
    },
    { type: 'separator' },
    {
      id: 'revoke',
      label: 'Thu hồi quyền (Revoke)',
      description: 'Gỡ allowance cho spender cũ',
      icon: <Trash2 className="h-4 w-4" />,
      variant: 'danger',
    },
  ];

  function handleSelect(item: DropdownMenuItem) {
    const label = item.label ?? item.id ?? 'action';
    setLastAction(label);
    showToast(`Đã chọn: ${label}`, item.variant === 'danger' ? 'warning' : 'info');
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-white px-4 py-3 dark:border-slate-800/70 dark:bg-slate-900/60">
        <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
          Thao tác gần nhất (lastAction):
        </span>
        <Badge variant="primary">{lastAction}</Badge>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Profile Header &amp; Custom Trigger
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Dùng prop header, type=&quot;header&quot;, type=&quot;separator&quot;, widthClassName và custom trigger Avatar.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <DropdownMenu
              header={{ title: 'treasury.eth', subtitle: '0x7a52...2222 · Connected' }}
              items={profileItems}
              widthClassName="w-64"
              trigger={
                <button
                  type="button"
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200/70 bg-white px-3 py-1.5 select-none hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
                >
                  <Avatar name="Treasury" size="sm" status="online" />
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-100">treasury.eth</span>
                </button>
              }
              onItemClick={handleSelect}
            />
            <DropdownMenu
              triggerText="Cài đặt"
              triggerVariant="secondary"
              items={profileItems}
              onItemClick={handleSelect}
            />
          </div>
        </Card>

        <Card className="space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Checkbox &amp; Radio (closeOnSelect=&#123;false&#125;)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Giữ menu mở khi bật/tắt nhiều mục checkbox hoặc đổi lựa chọn radio.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <DropdownMenu
              triggerText="Tùy chọn bảng"
              triggerVariant="outline"
              closeOnSelect={false}
              items={choiceItems}
              activeRadioValue={activeNetwork}
              onCheckboxChange={(item, checked) => {
                if (item.id === 'auto-refresh') setAutoRefresh(checked);
                if (item.id === 'show-testnet') setShowTestnet(checked);
                setLastAction(`${item.label}: ${checked ? 'ON' : 'OFF'}`);
              }}
              onRadioChange={(item, val) => {
                setActiveNetwork(val);
                setLastAction(`${item.label} (${String(val)})`);
              }}
            />
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              auto={String(autoRefresh)} | testnet={String(showTestnet)} | net={String(activeNetwork)}
            </span>
          </div>
        </Card>

        <Card className="space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Web3 Actions (Description, Badge, Success/Danger)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Hỗ trợ mô tả phụ, phím tắt, badge trạng thái, item disabled và variant success/danger.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <DropdownMenu
              triggerText="Thao tác ví"
              triggerVariant="primary"
              widthClassName="w-72"
              items={web3Items}
              onItemClick={handleSelect}
            />
            <DropdownMenu
              trigger={
                <button
                  type="button"
                  aria-label="Menu nhanh"
                  className="btn-outline btn-icon"
                >
                  <MoreHorizontal className="h-4 w-4" strokeWidth={2} />
                </button>
              }
              widthClassName="w-72"
              items={web3Items}
              onItemClick={handleSelect}
            />
          </div>
        </Card>

        <Card className="space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              4 Hướng Placement, TriggerSize &amp; Disabled
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Kiểm thử đủ bottom-left, bottom-right, top-left, top-right, kích thước sm và disabled.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {(['bottom-left', 'bottom-right', 'top-left', 'top-right'] as const).map((pos) => (
              <DropdownMenu
                key={pos}
                placement={pos}
                triggerText={pos}
                triggerSize="sm"
                triggerVariant="outline"
                items={[
                  { id: 'n1', label: 'Thông báo mới', icon: <Bell className="h-4 w-4" /> },
                  { type: 'separator' },
                  { id: 'n2', label: 'Xóa tất cả', icon: <Trash2 className="h-4 w-4" />, variant: 'danger' },
                ]}
                onItemClick={handleSelect}
              />
            ))}
            <DropdownMenu
              disabled
              triggerText="Disabled"
              triggerSize="sm"
              triggerVariant="secondary"
              items={profileItems}
            />
          </div>
        </Card>
      </div>
    </div>
  );
}

export const dropdownMenuDemoEntry: ComponentDemoEntry = {
  fileName: 'DropdownMenuDemo.tsx',
  Demo: DropdownMenuDemo,
  code: `import { useState } from 'react';
import { Copy, Trash2 } from 'lucide-react';
import { DropdownMenu } from '@/shared/components';

export function DropdownMenuDemo() {
  const [autoRefresh, setAutoRefresh] = useState(true);

  return (
    <DropdownMenu
      triggerText="Thao tác"
      header={{ title: 'treasury.eth', subtitle: '0x7a52...2222' }}
      closeOnSelect={false}
      onCheckboxChange={(item, checked) => {
        if (item.id === 'auto') setAutoRefresh(checked);
      }}
      items={[
        { type: 'header', label: 'Cài đặt' },
        { id: 'auto', type: 'checkbox', label: 'Tự động làm mới', checked: autoRefresh },
        { id: 'copy', label: 'Sao chép', icon: <Copy className="h-4 w-4" />, shortcut: '⌘C' },
        { type: 'separator' },
        { id: 'delete', label: 'Xóa', icon: <Trash2 className="h-4 w-4" />, variant: 'danger' },
      ]}
    />
  );
}`,
};
