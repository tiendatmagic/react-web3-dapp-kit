import { Activity, Coins, ShieldCheck, Wallet } from 'lucide-react';
import { StatCard } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function StatCardDemo() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          KPI StatCard Grid
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Trình bày đầy đủ 3 trạng thái changeType (increase, decrease, neutral), iconBgGradient và subtitle.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Tổng tài sản"
          value="$24,850"
          icon={<Wallet className="h-5 w-5" strokeWidth={2} />}
          changeValue="+12.4%"
          changeType="increase"
          subtitle="so với tháng trước"
        />
        <StatCard
          title="Giao dịch 24h"
          value="1,284"
          icon={<Activity className="h-5 w-5" strokeWidth={2} />}
          iconBgGradient="from-sky-500 to-cyan-500"
          changeValue="-3.1%"
          changeType="decrease"
          subtitle="so với hôm qua"
        />
        <StatCard
          title="Mạng hỗ trợ"
          value="7"
          icon={<ShieldCheck className="h-5 w-5" strokeWidth={2} />}
          iconBgGradient="from-emerald-500 to-teal-500"
          changeValue="100%"
          changeType="neutral"
          subtitle="Mainnet & Testnet"
        />
        <StatCard
          title="Token theo dõi"
          value="18"
          icon={<Coins className="h-5 w-5" strokeWidth={2} />}
          iconBgGradient="from-amber-500 to-orange-500"
          changeValue="+2"
          changeType="increase"
          subtitle="mới tuần này"
        />
      </div>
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
      title="Tổng tài sản"
      value="$24,850"
      icon={<Wallet className="h-5 w-5" />}
      changeValue="+12.4%"
      changeType="increase"
      subtitle="so với tháng trước"
    />
  );
}`,
};
