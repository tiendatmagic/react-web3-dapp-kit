import { useState } from 'react';
import { Sparkles } from 'lucide-react';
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
} from '@/shared/components';
import type { ComponentDemoEntry } from './types';

function AccordionDemo() {
  return (
    <Card>
      <Accordion defaultExpanded={['networks']}>
        <AccordionItem id="networks" title="Which EVM networks are supported?">
          Ethereum, Arbitrum One, Avalanche C-Chain, BNB Smart Chain, and their testnets.
        </AccordionItem>
        <AccordionItem id="rpc" title="How does RPC fallback work?">
          Failed RPC calls automatically retry across secondary endpoints configured in chains.config.ts.
        </AccordionItem>
      </Accordion>
    </Card>
  );
}

function DividerDemo() {
  return (
    <Card className="space-y-4">
      <Divider />
      <Divider label="OR" />
      <Divider label="Section Break" variant="dashed" />
    </Card>
  );
}

function RippleDemo() {
  return (
    <Card className="flex flex-wrap gap-4">
      <Ripple className="rounded-xl">
        <div className="cursor-pointer rounded-xl border border-slate-200/80 bg-slate-50 px-6 py-4 text-sm font-bold text-slate-800 select-none dark:border-slate-700 dark:bg-slate-800/60 dark:text-white">
          Click anywhere for Ripple
        </div>
      </Ripple>
      <Ripple color="rgba(13, 148, 136, 0.35)" className="rounded-xl">
        <Button variant="outline">Ripple Button</Button>
      </Ripple>
    </Card>
  );
}

function ScrollRevealDemo() {
  const [seed, setSeed] = useState(0);
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
          CountUpNumber &amp; ScrollReveal
        </span>
        <Button size="sm" variant="outline" onClick={() => setSeed((s) => s + 1)}>
          Replay
        </Button>
      </div>
      <ScrollReveal key={seed}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200/70 p-4 text-center dark:border-slate-800">
            <div className="text-2xl font-black text-primary">
              <CountUpNumber target={52} />+
            </div>
            <div className="text-xs font-semibold text-slate-500">Components</div>
          </div>
          <div className="rounded-xl border border-slate-200/70 p-4 text-center dark:border-slate-800">
            <div className="text-2xl font-black text-secondary">
              <CountUpNumber target={7} />
            </div>
            <div className="text-xs font-semibold text-slate-500">EVM Chains</div>
          </div>
          <div className="rounded-xl border border-slate-200/70 p-4 text-center dark:border-slate-800">
            <div className="text-2xl font-black text-emerald-600">
              <CountUpNumber target={100} />%
            </div>
            <div className="text-xs font-semibold text-slate-500">TypeScript</div>
          </div>
        </div>
      </ScrollReveal>
    </Card>
  );
}

function PageHeadersDemo() {
  return (
    <div className="space-y-5">
      <PageHeroBanner
        icon={<Sparkles className="h-5 w-5" />}
        title="React Web3 Wallet"
        description="Modern starter kit with thirdweb v5, Tailwind CSS v4, and reusable UI components."
        metrics={[
          { key: 'chains', label: 'Chains', value: '7' },
          { key: 'components', label: 'Components', value: '52' },
        ]}
      />
      <Card className="space-y-5">
        <PageHeader title="Page Header" description="Use at the top of feature routes." />
        <SectionHeader
          title="Section Header"
          description="Use to separate logical groups inside a page."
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
    <Accordion defaultExpanded={['networks']}>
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
      <Divider />
      <Divider label="OR" />
      <Divider label="Dashed" variant="dashed" />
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
    <ScrollReveal>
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
      <SectionHeader title="Section Header" description="Logical group title." />
    </div>
  );
}`,
  },
};
