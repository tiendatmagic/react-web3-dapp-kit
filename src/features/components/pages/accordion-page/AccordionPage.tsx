import { useState } from 'react';
import { Accordion, AccordionItem, Card, Switch } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function AccordionDemo() {
  const [multiple, setMultiple] = useState(false);

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Câu hỏi thường gặp (FAQ Accordion)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Hỗ trợ mở đơn hoặc mở nhiều mục (multiple), subtitle, defaultExpanded / defaultOpen và disabled.
          </p>
        </div>
        <Switch
          type="inline"
          checked={multiple}
          onChange={setMultiple}
          label="Mở nhiều mục (multiple)"
        />
      </div>

      <Accordion multiple={multiple} defaultExpanded={['faq-1']}>
        <AccordionItem
          id="faq-1"
          title="Ứng dụng hỗ trợ những mạng EVM nào?"
          subtitle="7 mạng Mainnet & Testnet"
        >
          Bao gồm Ethereum, BNB Smart Chain, Arbitrum One, Avalanche C-Chain cùng các mạng testnet tương ứng.
        </AccordionItem>
        <AccordionItem
          id="faq-2"
          title="Cơ chế RPC Fallback hoạt động ra sao?"
          subtitle="Tự động chuyển node khi lỗi"
          defaultOpen={false}
        >
          Khi RPC chính phản hồi chậm hoặc lỗi giới hạn tần suất, hệ thống tự động định tuyến sang node dự phòng trong pool.
        </AccordionItem>
        <AccordionItem
          id="faq-3"
          title="Làm sao để đổi giao diện Sáng / Tối?"
          subtitle="Không độ trễ màu"
        >
          Sử dụng nút ThemeSwitcher ở góc dưới Sidebar để chuyển đổi tức thì giữa Light Mode và Dark Mode.
        </AccordionItem>
        <AccordionItem
          id="faq-4"
          title="Tính năng nâng cao (Đang bảo trì)"
          subtitle="disabled={true}"
          disabled
        >
          Nội dung tạm khóa.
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
    <Accordion multiple defaultExpanded={['faq-1']}>
      <AccordionItem id="faq-1" title="Hỗ trợ mạng nào?" subtitle="7 mạng EVM">
        Ethereum, BNB Smart Chain, Arbitrum, Avalanche và testnet.
      </AccordionItem>
      <AccordionItem id="faq-2" title="Mục bị khóa" disabled>
        Nội dung không thể mở.
      </AccordionItem>
    </Accordion>
  );
}`,
};
