import { useState } from 'react';
import { ButtonGroup, Card } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function ButtonGroupDemo() {
  const [timeframe, setTimeframe] = useState('30d');
  const [filters, setFilters] = useState<string[]>(['swap', 'stake']);
  const [variantVal, setVariantVal] = useState('opt1');
  const [viewMode, setViewMode] = useState('list');

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-5">
        <div className="space-y-2">
          <span className="form-label">Single Select (Outline)</span>
          <ButtonGroup
            options={[
              { label: '7D', value: '7d' },
              { label: '30D', value: '30d' },
              { label: '90D', value: '90d' },
              { label: '1Y', value: '1y' },
            ]}
            value={timeframe}
            onChange={(val) => setTimeframe(String(Array.isArray(val) ? val[0] : val))}
          />
          <p className="font-mono text-xs text-slate-400">timeframe = &quot;{timeframe}&quot;</p>
        </div>

        <div className="space-y-2">
          <span className="form-label">Multiple Select (Secondary)</span>
          <ButtonGroup
            multiple
            variant="secondary"
            options={[
              { label: 'Swap', value: 'swap' },
              { label: 'Stake', value: 'stake' },
              { label: 'Bridge', value: 'bridge' },
            ]}
            value={filters}
            onChange={(val) => setFilters(Array.isArray(val) ? val.map(String) : [String(val)])}
          />
          <p className="font-mono text-xs text-slate-400">
            filters = [{filters.map((f) => `"${f}"`).join(', ')}]
          </p>
        </div>
      </Card>

      <Card className="space-y-5">
        <div className="space-y-2">
          <span className="form-label">Primary &amp; Sizes</span>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonGroup
              size="sm"
              variant="primary"
              options={[
                { label: 'S1', value: 'opt1' },
                { label: 'S2', value: 'opt2' },
              ]}
              value={variantVal}
              onChange={(val) => setVariantVal(String(Array.isArray(val) ? val[0] : val))}
            />
            <ButtonGroup
              size="lg"
              variant="outline"
              options={[
                { label: 'Tab A', value: 'opt1' },
                { label: 'Tab B', value: 'opt2' },
              ]}
              value={variantVal}
              onChange={(val) => setVariantVal(String(Array.isArray(val) ? val[0] : val))}
            />
          </div>
        </div>

        <div className="space-y-2">
          <span className="form-label">Vertical Orientation</span>
          <div className="max-w-xs">
            <ButtonGroup
              orientation="vertical"
              fullWidth
              options={[
                { label: 'Danh sách', value: 'list' },
                { label: 'Lưới thẻ', value: 'grid' },
                { label: 'Bảng dữ liệu', value: 'table' },
              ]}
              value={viewMode}
              onChange={(val) => setViewMode(String(Array.isArray(val) ? val[0] : val))}
            />
          </div>
        </div>
      </Card>
    </div>
  );
}

export const buttonGroupDemoEntry: ComponentDemoEntry = {
  fileName: 'ButtonGroupDemo.tsx',
  Demo: ButtonGroupDemo,
  code: `import { useState } from 'react';
import { ButtonGroup } from '@/shared/components';

export function ButtonGroupDemo() {
  const [timeframe, setTimeframe] = useState('30d');

  return (
    <ButtonGroup
      options={[
        { label: '7D', value: '7d' },
        { label: '30D', value: '30d' },
        { label: '90D', value: '90d' },
      ]}
      value={timeframe}
      onChange={(val) => setTimeframe(String(Array.isArray(val) ? val[0] : val))}
    />
  );
}`,
};
