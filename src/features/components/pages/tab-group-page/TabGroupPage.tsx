import { useState } from 'react';
import { Activity, Coins, LayoutGrid } from 'lucide-react';
import { Card, TabGroup } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function TabGroupDemo() {
  const [tab, setTab] = useState('overview');
  const [sizeTab, setSizeTab] = useState('sm');
  const [flexTab, setFlexTab] = useState('assets');

  return (
    <div className="space-y-6">
      <Card className="space-y-4">
        <span className="form-label">Icons &amp; Badges</span>
        <div className="w-fit overflow-x-auto">
          <TabGroup
            value={tab}
            onChange={setTab}
            options={[
              { value: 'overview', label: 'Overview', icon: <LayoutGrid className="h-3.5 w-3.5" />, badge: 4 },
              { value: 'tokens', label: 'Tokens', icon: <Coins className="h-3.5 w-3.5" />, badge: 12 },
              { value: 'activity', label: 'Activity', icon: <Activity className="h-3.5 w-3.5" /> },
            ]}
          />
        </div>
        <p className="font-mono text-xs text-slate-400">activeTab = &quot;{tab}&quot;</p>
      </Card>

      <Card className="space-y-4">
        <span className="form-label">Sizes (sm · md · lg)</span>
        <div className="flex flex-col items-start gap-3">
          {(['sm', 'md', 'lg'] as const).map((sz) => (
            <div key={sz} className="w-fit">
              <TabGroup
                size={sz}
                value={sizeTab}
                onChange={setSizeTab}
                options={[
                  { value: 'sm', label: 'Small' },
                  { value: 'md', label: 'Medium' },
                  { value: 'lg', label: 'Large' },
                ]}
              />
            </div>
          ))}
        </div>
      </Card>

      <Card className="space-y-3">
        <span className="form-label">Full Width (flex)</span>
        <TabGroup
          flex
          value={flexTab}
          onChange={setFlexTab}
          options={[
            { value: 'assets', label: 'Tài sản' },
            { value: 'nfts', label: 'NFTs' },
            { value: 'history', label: 'Lịch sử' },
          ]}
        />
      </Card>
    </div>
  );
}

export const tabGroupDemoEntry: ComponentDemoEntry = {
  fileName: 'TabGroupDemo.tsx',
  Demo: TabGroupDemo,
  code: `import { useState } from 'react';
import { TabGroup } from '@/shared/components';

export function TabGroupDemo() {
  const [tab, setTab] = useState('overview');

  return (
    <TabGroup
      value={tab}
      onChange={setTab}
      options={[
        { value: 'overview', label: 'Overview', badge: 4 },
        { value: 'tokens', label: 'Tokens', badge: 12 },
        { value: 'activity', label: 'Activity' },
      ]}
    />
  );
}`,
};
