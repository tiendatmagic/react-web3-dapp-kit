import { CodeBlock } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function CodeBlockDemo() {
  return (
    <div className="space-y-6">
      <CodeBlock
        files={[
          {
            name: 'format.ts',
            language: 'ts',
            highlightLines: [2],
            code: `export function formatShortAddress(address: string): string {
  return \`\${address.slice(0, 6)}...\${address.slice(-4)}\`;
}`,
          },
          {
            name: 'WalletBadge.tsx',
            language: 'tsx',
            code: `import { Badge } from '@/shared/components';

export function WalletBadge({ address }: { address: string }) {
  return <Badge variant="primary">{address}</Badge>;
}`,
          },
        ]}
      />

      <CodeBlock
        fileName="collapsible.ts"
        language="ts"
        collapsible
        code={`export const SUPPORTED_CHAIN_IDS = [
  1,
  56,
  97,
  42161,
  43113,
  43114,
  421614,
] as const;

export function isSupportedChain(id: number): boolean {
  return SUPPORTED_CHAIN_IDS.includes(id as (typeof SUPPORTED_CHAIN_IDS)[number]);
}`}
      />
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
      fileName="example.ts"
      language="ts"
      showCopyButton
      showLineNumbers
      collapsible
      code="export const hello = 'world';"
    />
  );
}`,
};
