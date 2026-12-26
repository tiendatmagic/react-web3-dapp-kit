import { useState } from 'react';
import { ChevronDown, Minus, Sparkles } from 'lucide-react';
import {
  Accordion,
  AccordionItem,
  Button,
  Card,
  CountUpNumber,
  Divider,
  PageHeader,
  PageHeroBanner,
  Ripple,
  ScrollReveal,
  SectionHeader,
  Switch,
} from '@/shared/components';
import type { ComponentDemoEntry } from './types';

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

function DividerDemo() {
  return (
    <Card className="space-y-6">
      <div className="space-y-4">
        <h4 className="flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
          <Minus className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
          Horizontal Dividers
        </h4>
        <Divider label="HOẶC" labelAlign="center" variant="solid" />
        <Divider label="Nét đứt bên trái" labelAlign="left" variant="dashed" />
        <Divider label="Gradient bên phải" labelAlign="right" variant="gradient" />
      </div>

      <div className="space-y-2">
        <span className="form-label">Vertical Divider</span>
        <div className="flex h-10 items-center gap-4 text-xs font-bold text-slate-600 dark:text-slate-300">
          <span>Ethereum</span>
          <Divider orientation="vertical" />
          <span>BSC</span>
          <Divider orientation="vertical" variant="dashed" />
          <span>Arbitrum</span>
          <Divider orientation="vertical" variant="gradient" />
          <span>Avalanche</span>
        </div>
      </div>
    </Card>
  );
}

function RippleDemo() {
  return (
    <Card className="flex flex-wrap items-center gap-4">
      <Ripple className="rounded-xl">
        <div className="cursor-pointer rounded-xl border border-slate-200/80 bg-slate-50 px-6 py-4 text-sm font-bold text-slate-800 select-none dark:border-slate-700 dark:bg-slate-800/60 dark:text-white">
          Click anywhere for Ripple
        </div>
      </Ripple>
      <Ripple color="rgba(13, 148, 136, 0.35)" className="rounded-xl">
        <Button variant="outline">Colored Ripple</Button>
      </Ripple>
      <Ripple centered color="rgba(2, 132, 199, 0.35)" className="rounded-xl">
        <Button variant="secondary">Centered Ripple</Button>
      </Ripple>
    </Card>
  );
}

function ScrollRevealDemo() {
  const [seed, setSeed] = useState(0);
  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
          CountUpNumber &amp; ScrollReveal Stagger
        </span>
        <Button size="sm" variant="outline" onClick={() => setSeed((s) => s + 1)}>
          Replay Animation
        </Button>
      </div>
      <div key={seed} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ScrollReveal delayMs={0}>
          <div className="rounded-xl border border-slate-200/70 p-4 text-center dark:border-slate-800">
            <div className="text-2xl font-black text-primary">
              <CountUpNumber target={52} />+
            </div>
            <div className="text-xs font-semibold text-slate-500">Shared Components</div>
          </div>
        </ScrollReveal>
        <ScrollReveal delayMs={120}>
          <div className="rounded-xl border border-slate-200/70 p-4 text-center dark:border-slate-800">
            <div className="text-2xl font-black text-secondary">
              <CountUpNumber target={7} />
            </div>
            <div className="text-xs font-semibold text-slate-500">EVM Chains</div>
          </div>
        </ScrollReveal>
        <ScrollReveal delayMs={240}>
          <div className="rounded-xl border border-slate-200/70 p-4 text-center dark:border-slate-800">
            <div className="text-2xl font-black text-emerald-600">
              <CountUpNumber target={100} />%
            </div>
            <div className="text-xs font-semibold text-slate-500">TypeScript Strict</div>
          </div>
        </ScrollReveal>
      </div>
    </Card>
  );
}

function PageHeadersDemo() {
  return (
    <div className="space-y-5">
      <PageHeroBanner
        icon={<Sparkles className="h-5 w-5" />}
        eyebrow="Starter Kit"
        title="React Web3 Wallet"
        description="Modern starter kit with thirdweb v5, Tailwind CSS v4, and reusable UI components."
        actions={<Button size="sm" variant="secondary">Get Started</Button>}
        metrics={[
          { key: 'chains', label: 'EVM Chains', value: '7' },
          { key: 'components', label: 'Components', value: '52' },
        ]}
      />
      <Card className="space-y-6">
        <PageHeader
          title="Page Header"
          description="Dùng ở đầu các trang tính năng kèm cụm nút hành động bên phải."
          actions={<Button size="sm" variant="primary">Tạo mới</Button>}
        />
        <SectionHeader
          eyebrow="Overview"
          title="Section Header"
          description="Dùng để phân nhóm nội dung rõ ràng bên trong trang."
          actions={<Button size="sm" variant="outline">Xem tất cả</Button>}
        />
      </Card>
    </div>
  );
}

export const UTILITY_DEMOS: Record<string, ComponentDemoEntry> = {
  accordion: {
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
  },
  divider: {
    fileName: 'DividerDemo.tsx',
    Demo: DividerDemo,
    code: `import { Divider } from '@/shared/components';

export function DividerDemo() {
  return (
    <div className="space-y-4">
      <Divider label="OR" labelAlign="center" variant="solid" />
      <Divider label="Dashed" labelAlign="left" variant="dashed" />
      <Divider label="Gradient" labelAlign="right" variant="gradient" />
    </div>
  );
}`,
  },
  ripple: {
    fileName: 'RippleDemo.tsx',
    Demo: RippleDemo,
    code: `import { Ripple } from '@/shared/components';

export function RippleDemo() {
  return (
    <Ripple className="rounded-xl">
      <div className="cursor-pointer rounded-xl border px-6 py-4 font-bold">
        Click for Ripple
      </div>
    </Ripple>
  );
}`,
  },
  'scroll-reveal': {
    fileName: 'ScrollRevealDemo.tsx',
    Demo: ScrollRevealDemo,
    code: `import { CountUpNumber, ScrollReveal } from '@/shared/components';

export function ScrollRevealDemo() {
  return (
    <ScrollReveal delayMs={120}>
      <div className="text-3xl font-black text-primary">
        <CountUpNumber target={52} />+
      </div>
    </ScrollReveal>
  );
}`,
  },
  'page-headers': {
    fileName: 'PageHeadersDemo.tsx',
    Demo: PageHeadersDemo,
    code: `import { PageHeader, PageHeroBanner, SectionHeader } from '@/shared/components';

export function PageHeadersDemo() {
  return (
    <div className="space-y-6">
      <PageHeroBanner
        title="React Web3 Wallet"
        description="Starter kit with thirdweb v5 and Tailwind CSS v4."
        metrics={[{ key: 'chains', label: 'Chains', value: '7' }]}
      />
      <PageHeader title="Page Header" description="Top of feature route." />
      <SectionHeader eyebrow="Overview" title="Section Header" description="Logical group title." />
    </div>
  );
}`,
  },
};
