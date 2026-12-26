import { useState } from 'react';
import { Card, DateTimeRange, Switch, type DateRangeValue } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function DateTimeRangeDemo() {
  const [showPresets, setShowPresets] = useState(true);
  const [defaultRange, setDefaultRange] = useState<DateRangeValue>({ startDate: null, endDate: null });
  const [timeRange, setTimeRange] = useState<DateRangeValue>({ startDate: null, endDate: null });
  const [limitRange, setLimitRange] = useState<DateRangeValue>({ startDate: null, endDate: null });

  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="form-label">Khoảng thời gian (Date Time Range)</span>
        <Switch checked={showPresets} onChange={setShowPresets} type="inline" label="Hiện presets nhanh" />
      </div>
      <div className="space-y-4">
        <DateTimeRange
          label="Khoảng ngày mặc định"
          value={defaultRange}
          onChange={setDefaultRange}
          showPresets={showPresets}
        />
        <DateTimeRange
          label="Khoảng ngày kèm giờ chi tiết"
          value={timeRange}
          onChange={setTimeRange}
          showTime
          showPresets={showPresets}
        />
        <DateTimeRange
          label="Khoảng giới hạn (Min: 2026-07-10, Max: 2026-07-20)"
          value={limitRange}
          onChange={setLimitRange}
          minDate={new Date(2026, 6, 10)}
          maxDate={new Date(2026, 6, 20)}
          showPresets={showPresets}
        />
      </div>
      <div className="space-y-0.5 rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        <div>
          default = {defaultRange.startDate ? defaultRange.startDate.toLocaleDateString('vi-VN') : '-'} →{' '}
          {defaultRange.endDate ? defaultRange.endDate.toLocaleDateString('vi-VN') : '-'}
        </div>
        <div>
          withTime = {timeRange.startDate ? timeRange.startDate.toLocaleString('vi-VN') : '-'} →{' '}
          {timeRange.endDate ? timeRange.endDate.toLocaleString('vi-VN') : '-'}
        </div>
      </div>
    </Card>
  );
}

export const dateTimeRangeDemoEntry: ComponentDemoEntry = {
  fileName: 'DateTimeRangeDemo.tsx',
  Demo: DateTimeRangeDemo,
  code: `import { useState } from 'react';
import { DateTimeRange, type DateRangeValue } from '@/shared/components';

export function DateTimeRangeDemo() {
  const [range, setRange] = useState<DateRangeValue>({ startDate: null, endDate: null });

  return <DateTimeRange label="Report Window" value={range} onChange={setRange} showPresets />;
}`,
};
