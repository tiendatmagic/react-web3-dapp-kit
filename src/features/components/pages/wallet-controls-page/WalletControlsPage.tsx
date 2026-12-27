import { useActiveWalletChain } from 'thirdweb/react';
import { useI18n } from '@/core/contexts/i18n.context';
import { useTheme } from '@/core/contexts/theme.context';
import {
  Badge,
  Card,
  ConnectWalletButton,
  LanguageSelector,
  NetworkBadge,
  ThemeSwitcher,
} from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function WalletControlsDemo() {
  const { lang, t } = useI18n();
  const { theme, themeMode } = useTheme();
  const activeChain = useActiveWalletChain();

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            ConnectWalletButton
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Nút kết nối ví mặc định và biến thể tùy chỉnh prop label.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ConnectWalletButton />
          <ConnectWalletButton label="Đăng nhập Web3" />
        </div>
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            NetworkBadge (7 EVM Chains)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Hiển thị nút chuyển mạng nhanh sau khi kết nối ví.
          </p>
        </div>
        {activeChain ? (
          <div className="flex items-center gap-3">
            <NetworkBadge />
            <Badge variant="success" size="sm">Chain ID: {activeChain.id}</Badge>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400">
            Hãy kết nối ví ở thẻ bên cạnh để hiển thị và thử nghiệm NetworkBadge.
          </div>
        )}
      </Card>

      <Card className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              LanguageSelector (VI / EN)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Đổi ngôn ngữ tức thì toàn ứng dụng thông qua i18n context.
            </p>
          </div>
          <Badge variant="primary" size="sm">{lang.toUpperCase()}</Badge>
        </div>
        <LanguageSelector />
        <div className="space-y-1 rounded-xl bg-slate-100 p-3 font-mono text-xs text-slate-600 dark:bg-slate-950/40 dark:text-slate-300">
          <div>nav.home → &quot;{t('nav.home')}&quot;</div>
          <div>wallet.connect → &quot;{t('wallet.connect')}&quot;</div>
          <div>common.save → &quot;{t('common.save')}&quot;</div>
        </div>
      </Card>

      <Card className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              ThemeSwitcher (Light / System / Dark)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Pill trượt 3 chế độ theo OS prefers-color-scheme, đổi màu tức thì không bị trễ (theme-transition-disabled).
            </p>
          </div>
          <Badge variant={theme === 'dark' ? 'secondary' : 'warning'} size="sm">
            {themeMode} → {theme}
          </Badge>
        </div>
        <div className="flex items-center gap-3">
          <ThemeSwitcher />
          <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            Chế độ: <strong className="text-primary">{themeMode}</strong> ({theme})
          </span>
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
      <NetworkBadge />
      <LanguageSelector />
      <ThemeSwitcher />
      <ConnectWalletButton label="Đăng nhập Web3" />
    </div>
  );
}`,
};
