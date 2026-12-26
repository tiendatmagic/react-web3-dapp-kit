import { Card, CopyToClipboard } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function CopyToClipboardDemo() {
  const address = '0x71C7656EC7ab88b098defB751B7401B5f6d8976F';
  const txHash = '0x8a4f92c1e6b3d4a5f7890123456789abcdef0123456789abcdef0123456792c1';

  return (
    <Card className="space-y-5">
      <div className="space-y-2">
        <span className="form-label">Địa chỉ ví &amp; Kích cỡ nút (sm · md · lg)</span>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200/70 px-3 py-2 font-mono text-xs dark:border-slate-800">
            <span className="truncate max-w-[200px] sm:max-w-none">{address}</span>
            <CopyToClipboard text={address} size="sm" />
          </div>
          <CopyToClipboard text={address} size="md" label="Sao chép ví" />
          <CopyToClipboard text={txHash} size="lg" label="Sao chép Tx Hash" />
        </div>
      </div>
    </Card>
  );
}

export const copyToClipboardDemoEntry: ComponentDemoEntry = {
  fileName: 'CopyToClipboardDemo.tsx',
  Demo: CopyToClipboardDemo,
  code: `import { CopyToClipboard } from '@/shared/components';

export function CopyToClipboardDemo() {
  return <CopyToClipboard text="0x71C7656EC7ab88b098defB751B7401B5f6d8976F" label="Copy" />;
}`,
};
