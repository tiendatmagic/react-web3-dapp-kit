import { useState } from 'react';
import { Card, CodeBlock, Switch } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function CodeBlockDemo() {
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [showCopyButton, setShowCopyButton] = useState(true);
  const [wrapLines, setWrapLines] = useState(false);

  const singleSample = `import { useActiveAccount } from 'thirdweb/react';

export function WalletBalanceLabel() {
  const account = useActiveAccount();
  if (!account) return <span>Chưa kết nối ví</span>;
  return <span className="font-mono">{account.address.slice(0, 6)}...{account.address.slice(-4)}</span>;
}`;

  const longSample = Array.from(
    { length: 22 },
    (_, i) => `export const NODE_${i + 1} = "https://rpc-${i + 1}.example-chain.org";`,
  ).join('\n');

  return (
    <div className="space-y-6">
      <Card className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Single File (fileName &amp; highlightLines)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Bật/tắt showLineNumbers, showCopyButton và wrapLines trực tiếp trên khối mã nguồn.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Switch type="inline" checked={showLineNumbers} onChange={setShowLineNumbers} label="Line numbers" />
            <Switch type="inline" checked={showCopyButton} onChange={setShowCopyButton} label="Copy button" />
            <Switch type="inline" checked={wrapLines} onChange={setWrapLines} label="Wrap lines" />
          </div>
        </div>

        <CodeBlock
          fileName="WalletBalanceLabel.tsx"
          language="tsx"
          code={singleSample}
          highlightLines={[4, 6]}
          showLineNumbers={showLineNumbers}
          showCopyButton={showCopyButton}
          wrapLines={wrapLines}
        />
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Multi-file Tabs (files)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Chuyển đổi giữa nhiều tệp mã nguồn ngay trong cùng một CodeBlock.
          </p>
        </div>

        <CodeBlock
          files={[
            {
              name: 'wallet.ts',
              language: 'ts',
              highlightLines: [2],
              code: `export function shorten(addr: string): string {\n  return \`\${addr.slice(0, 6)}...\${addr.slice(-4)}\`;\n}`,
            },
            {
              name: 'Badge.tsx',
              language: 'tsx',
              code: `import { Badge } from '@/shared/components';\n\nexport const Status = () => <Badge variant="success">Active</Badge>;`,
            },
            {
              name: 'theme.css',
              language: 'css',
              code: `:root {\n  --color-primary: #0d9488;\n  --color-secondary: #0284c7;\n}`,
            },
          ]}
          showLineNumbers
        />
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Collapsible &amp; maxHeight
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Giới hạn chiều cao cuộn bằng maxHeight=&quot;240px&quot; kết hợp nút thu gọn/mở rộng.
          </p>
        </div>

        <CodeBlock
          fileName="rpc-nodes.ts"
          language="ts"
          collapsible
          maxHeight="240px"
          code={longSample}
        />
      </Card>
    </div>
  );
}

export const codeBlockDemoEntry: ComponentDemoEntry = {
  fileName: 'CodeBlockDemo.tsx',
  Demo: CodeBlockDemo,
  code: `import { CodeBlock } from '@/shared/components';

export function CodeBlockDemo() {
  return (
    <CodeBlock
      fileName="wallet.ts"
      language="ts"
      code="export const CHAIN_ID = 56;"
      highlightLines={[1]}
      showLineNumbers
      showCopyButton
      maxHeight="240px"
      collapsible
    />
  );
}`,
};
