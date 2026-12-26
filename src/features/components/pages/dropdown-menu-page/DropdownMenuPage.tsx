import { Copy, ExternalLink, LogOut, Settings, Shield } from 'lucide-react';
import { useToast } from '@/core/contexts/toast.context';
import { Card, DropdownMenu } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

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

export const dropdownMenuDemoEntry: ComponentDemoEntry = {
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
};
