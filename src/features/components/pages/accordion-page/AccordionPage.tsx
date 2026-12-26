import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Accordion, AccordionItem, Card, Switch } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function AccordionDemo() {
  const [multiple, setMultiple] = useState(false);

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800/60">
        <span className="flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
          <ChevronDown className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
          Accordion FAQ
        </span>
        <Switch
          checked={multiple}
          onChange={setMultiple}
          type="inline"
          label="Cho phép mở nhiều mục"
        />
      </div>

      <Accordion key={multiple ? 'multi' : 'single'} multiple={multiple} defaultExpanded={['connect']}>
        <AccordionItem id="connect" title="Làm sao để kết nối ví Web3?" subtitle="MetaMask, OKX, Trust, Coinbase, Google">
          Nhấn nút Kết nối ví trên thanh tiêu đề và chọn nhà cung cấp ví hoặc đăng nhập nhanh bằng Google In-App Wallet.
        </AccordionItem>
        <AccordionItem id="networks" title="Những mạng EVM nào được hỗ trợ?" subtitle="4 Mainnet · 3 Testnet">
          Ethereum (1), Arbitrum One (42161), Avalanche C-Chain (43114), BNB Smart Chain (56) cùng các mạng testnet tương ứng.
        </AccordionItem>
        <AccordionItem id="rpc" title="Cơ chế tự động chuyển RPC dự phòng?" subtitle="Auto-failover">
          Khi một RPC endpoint gặp lỗi mạng, timeout hoặc HTTP 429/5xx, rpc-fallback tự động chuyển sang node khỏe mạnh tiếp theo.
        </AccordionItem>
      </Accordion>
    </Card>
  );
}

export const accordionDemoEntry: ComponentDemoEntry = {
  fileName: 'AccordionDemo.tsx',
  Demo: AccordionDemo,
  code: `import { Accordion, AccordionItem } from '@/shared/components';

export function AccordionDemo() {
  return (
    <Accordion multiple={false} defaultExpanded={['networks']}>
      <AccordionItem id="networks" title="Which networks are supported?">
        Ethereum, Arbitrum, Avalanche, BSC, and testnets.
      </AccordionItem>
      <AccordionItem id="rpc" title="How does RPC fallback work?">
        Failed calls retry across secondary endpoints.
      </AccordionItem>
    </Accordion>
  );
}`,
};
