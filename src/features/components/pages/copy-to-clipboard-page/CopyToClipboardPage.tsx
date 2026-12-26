import { useState } from 'react';
import { useToast } from '@/core/contexts/toast.context';
import { Badge, Card, CopyToClipboard } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function CopyToClipboardDemo() {
  const { showToast } = useToast();
  const [copyCount, setCopyCount] = useState(0);

  const address = '0x7a52B49e3B838823c91a6A16dC3584f4aC652222';
  const txHash = '0x9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08';

  function handleCopied(label: string) {
    setCopyCount((c) => c + 1);
    showToast(`Đã sao chép ${label}`, 'success');
  }

  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            CopyToClipboard Sizes, Title &amp; onCopy
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Hỗ trợ 3 kích cỡ sm / md / lg, tooltip tùy chỉnh (title) và callback onCopy.
          </p>
        </div>
        <Badge variant="primary" size="sm">Copied: {copyCount} lần</Badge>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-2 rounded-xl border border-slate-200/60 bg-slate-100/60 p-4 dark:border-slate-800/60 dark:bg-slate-950/40">
          <span className="form-label">Địa chỉ ví (size=&quot;md&quot;)</span>
          <CopyToClipboard
            text={address}
            label="0x7a52...2222"
            size="md"
            title="Nhấn để sao chép địa chỉ ví"
            onCopy={() => handleCopied('địa chỉ ví')}
          />
        </div>

        <div className="space-y-2 rounded-xl border border-slate-200/60 bg-slate-100/60 p-4 dark:border-slate-800/60 dark:bg-slate-950/40">
          <span className="form-label">Transaction Hash (size=&quot;sm&quot;)</span>
          <CopyToClipboard
            text={txHash}
            label="0x9f86...0a08"
            size="sm"
            title="Sao chép mã giao dịch"
            onCopy={() => handleCopied('Tx Hash')}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6 pt-1">
        <CopyToClipboard text={address} label="Size sm" size="sm" onCopy={() => handleCopied('sm')} />
        <CopyToClipboard text={address} label="Size md" size="md" onCopy={() => handleCopied('md')} />
        <CopyToClipboard text={address} label="Size lg" size="lg" onCopy={() => handleCopied('lg')} />
      </div>
    </Card>
  );
}

export const copyToClipboardDemoEntry: ComponentDemoEntry = {
  fileName: 'CopyToClipboardDemo.tsx',
  Demo: CopyToClipboardDemo,
  code: `import { CopyToClipboard } from '@/shared/components';

export function CopyToClipboardDemo() {
  return (
    <CopyToClipboard
      text="0x7a52B49e3B838823c91a6A16dC3584f4aC652222"
      label="0x7a52...2222"
      size="md"
      title="Sao chép địa chỉ ví"
      onCopy={() => console.log('copied')}
    />
  );
}`,
};
