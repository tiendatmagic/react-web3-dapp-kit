import { Badge, Card, CopyToClipboard, KeyValueList } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function KeyValueListDemo() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-3">
        <span className="form-label">Transaction Receipt</span>
        <KeyValueList
          items={[
            {
              label: 'Tx Hash',
              value: (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                  0x8a4f...92c1
                  <CopyToClipboard text="0x8a4f92c1000000000000000000000000000092c1" size="sm" />
                </span>
              ),
            },
            { label: 'Network', value: 'BSC Mainnet (56)' },
            { label: 'Amount', value: '250.00 USDT' },
            { label: 'Status', value: <Badge variant="success" pulse>Confirmed</Badge> },
          ]}
        />
      </Card>
      <Card className="space-y-3">
        <span className="form-label">Wallet Metadata</span>
        <KeyValueList
          items={[
            { label: 'Connector', value: 'MetaMask (EIP-6963)' },
            { label: 'Token Standard', value: 'BEP-20 / ERC-20' },
            { label: 'Gas Limit', value: '21,000' },
            { label: 'Confirmations', value: '12 blocks' },
          ]}
        />
      </Card>
    </div>
  );
}

export const keyValueListDemoEntry: ComponentDemoEntry = {
  fileName: 'KeyValueListDemo.tsx',
  Demo: KeyValueListDemo,
  code: `import { KeyValueList } from '@/shared/components';

export function KeyValueListDemo() {
  return (
    <KeyValueList
      items={[
        { label: 'Network', value: 'BSC Mainnet (56)' },
        { label: 'Token', value: 'USDT (BEP-20)' },
        { label: 'Gas Limit', value: '21,000' },
      ]}
    />
  );
}`,
};
