import { useState } from 'react';
import { Card, DatePicker, Switch } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function DatePickerDemo() {
  const [date, setDate] = useState<Date | null>(new Date());
  const [dateTime, setDateTime] = useState<Date | null>(new Date());
  const [limited, setLimited] = useState<Date | null>(null);
  const [useMinToday, setUseMinToday] = useState(true);
  const [noClear, setNoClear] = useState<Date | null>(new Date());

  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            DatePicker Modes &amp; Constraints
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Hỗ trợ enableTime, minDate / maxDate động, clearable, placeholder tùy chỉnh và disabled.
          </p>
        </div>
        <Switch
          type="inline"
          checked={useMinToday}
          onChange={setUseMinToday}
          label="Bật minDate (hôm nay)"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <DatePicker
          label="Chọn ngày mặc định"
          placeholder="Chọn ngày thanh toán..."
          value={date}
          onChange={setDate}
          minDate={useMinToday ? new Date() : undefined}
        />
        <DatePicker
          label="Ngày & giờ (enableTime)"
          value={dateTime}
          onChange={setDateTime}
          enableTime
        />
        <DatePicker
          label="Giới hạn (10–20/07/2026)"
          placeholder="Trong tháng 7/2026"
          value={limited}
          onChange={setLimited}
          minDate={new Date(2026, 6, 10)}
          maxDate={new Date(2026, 6, 20)}
        />
        <DatePicker
          label="Không nút xóa (clearable={false})"
          value={noClear}
          onChange={setNoClear}
          clearable={false}
        />
        <DatePicker
          label="Disabled State"
          value={new Date(2026, 0, 15)}
          onChange={() => {}}
          disabled
        />
      </div>

      <div className="space-y-0.5 rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        <div>date = {date ? date.toLocaleDateString('vi-VN') : '(empty)'}</div>
        <div>dateTime = {dateTime ? dateTime.toISOString() : '(empty)'}</div>
        <div>limited = {limited ? limited.toLocaleDateString('vi-VN') : '(empty)'}</div>
      </div>
    </Card>
  );
}

export const datePickerDemoEntry: ComponentDemoEntry = {
  fileName: 'DatePickerDemo.tsx',
  Demo: DatePickerDemo,
  code: `import { useState } from 'react';
import { DatePicker } from '@/shared/components';

export function DatePickerDemo() {
  const [date, setDate] = useState<Date | null>(new Date());

  return (
    <DatePicker
      label="Settlement Date"
      placeholder="Chọn ngày..."
      value={date}
      onChange={setDate}
      enableTime
      clearable
    />
  );
}`,
};
