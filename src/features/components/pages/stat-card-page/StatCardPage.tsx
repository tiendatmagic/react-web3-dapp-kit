import { Activity, Layers, ShieldCheck, Wallet } from 'lucide-react';
import { StatCard } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function StatCardDemo() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Total Balance"
        value="$24,850"
        icon={<Wallet className="h-5 w-5" />}
        changeValue="+12.4%"
        changeType="increase"
        subtitle="So với tuần trước"
      />
      <StatCard
        title="Transactions"
        value="1,284"
        icon={<Activity className="h-5 w-5" />}
        changeValue="+84"
        changeType="increase"
        subtitle="Trong 30 ngày qua"
        iconBgGradient="from-sky-500 to-cyan-500"
      />
      <StatCard
        title="Gas Spent"
        value="0.142 BNB"
        icon={<Layers className="h-5 w-5" />}
        changeValue="-3.1%"
        changeType="decrease"
        subtitle="Tiết kiệm hơn tháng trước"
        iconBgGradient="from-amber-500 to-orange-500"
      />
      <StatCard
        title="Networks"
        value="7 EVM"
        icon={<ShieldCheck className="h-5 w-5" />}
        changeValue="Stable"
        changeType="neutral"
        subtitle="4 Mainnet · 3 Testnet"
        iconBgGradient="from-emerald-500 to-teal-500"
      />
    </div>
  );
}

export const statCardDemoEntry: ComponentDemoEntry = {
  fileName: 'StatCardDemo.tsx',
  Demo: StatCardDemo,
  code: `import { Wallet } from 'lucide-react';
import { StatCard } from '@/shared/components';

export function StatCardDemo() {
  return (
    <StatCard
      title="Total Balance"
      value="$24,850"
      icon={<Wallet className="h-5 w-5" />}
      changeValue="+12.4%"
      changeType="increase"
      subtitle="vs last week"
    />
  );
}`,
};
