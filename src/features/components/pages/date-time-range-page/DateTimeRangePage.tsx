import { useState } from 'react';
import { Card, DateTimeRange, Switch, type DateRangeValue } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function DateTimeRangeDemo() {
  const [showPresets, setShowPresets] = useState(true);
  const [range, setRange] = useState<DateRangeValue>({
    startDate: new Date(2026, 6, 1),
    endDate: new Date(2026, 6, 14),
  });
  const [timeRange, setTimeRange] = useState<DateRangeValue>({
    startDate: new Date(2026, 6, 5, 9, 0),
    endDate: new Date(2026, 6, 12, 18, 30),
  });
  const [noClearRange, setNoClearRange] = useState<DateRangeValue>({
    startDate: new Date(2026, 6, 10),
    endDate: new Date(2026, 6, 20),
  });

  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            DateTimeRange Presets, showTime &amp; States
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Mặc định showPresets=false; hỗ trợ 4 mốc nhanh (Hôm nay, Hôm qua, 7 ngày, 30 ngày), clearable và disabled.
          </p>
        </div>
        <Switch
          type="inline"
          checked={showPresets}
          onChange={setShowPresets}
          label="showPresets"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <DateTimeRange
          label="Khoảng ngày mặc định"
          placeholder="Chọn từ ngày — đến ngày..."
          value={range}
          onChange={setRange}
          showPresets={showPresets}
        />
        <DateTimeRange
          label="Kèm giờ/phút (showTime)"
          value={timeRange}
          onChange={setTimeRange}
          showTime
          showPresets={showPresets}
        />
        <DateTimeRange
          label="Không nút xóa (clearable={false})"
          value={noClearRange}
          onChange={setNoClearRange}
          clearable={false}
          showPresets={false}
        />
        <DateTimeRange
          label="Disabled State"
          value={range}
          onChange={() => {}}
          disabled
        />
      </div>

      <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        range = {range.startDate ? range.startDate.toLocaleDateString('vi-VN') : '-'} →{' '}
        {range.endDate ? range.endDate.toLocaleDateString('vi-VN') : '-'}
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
  const [range, setRange] = useState<DateRangeValue>({
    startDate: new Date(2026, 6, 1),
    endDate: new Date(2026, 6, 14),
  });

  return (
    <DateTimeRange
      label="Filter Period"
      value={range}
      onChange={setRange}
      showPresets
      showTime
    />
  );
}`,
};
