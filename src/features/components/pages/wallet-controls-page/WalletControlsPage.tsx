import { Card, ConnectWalletButton, LanguageSelector, NetworkBadge, ThemeSwitcher } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function WalletControlsDemo() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Card className="space-y-3">
        <span className="form-label">Connect Wallet Button</span>
        <div className="pt-1">
          <ConnectWalletButton />
        </div>
      </Card>
      <Card className="space-y-3">
        <span className="form-label">Network Switcher</span>
        <div className="pt-1">
          <NetworkBadge />
        </div>
      </Card>
      <Card className="space-y-3">
        <span className="form-label">Language Selector (EN/VI)</span>
        <div className="pt-1">
          <LanguageSelector />
        </div>
      </Card>
      <Card className="space-y-3">
        <span className="form-label">Theme Switcher (Light/Dark)</span>
        <div className="pt-1">
          <ThemeSwitcher />
        </div>
      </Card>
    </div>
  );
}

export const walletControlsDemoEntry: ComponentDemoEntry = {
  fileName: 'WalletControlsDemo.tsx',
  Demo: WalletControlsDemo,
  code: `import {
  ConnectWalletButton,
  LanguageSelector,
  NetworkBadge,
  ThemeSwitcher,
} from '@/shared/components';

export function WalletControlsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ConnectWalletButton />
      <NetworkBadge />
      <LanguageSelector />
      <ThemeSwitcher />
    </div>
  );
}`,
};
