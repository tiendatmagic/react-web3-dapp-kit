import { useState } from 'react';
import { Card, DatePicker } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function DatePickerDemo() {
  const [date, setDate] = useState<Date | null>(new Date());
  const [dateTime, setDateTime] = useState<Date | null>(new Date());
  const [limited, setLimited] = useState<Date | null>(null);
  return (
    <Card className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <DatePicker label="Chọn ngày mặc định" value={date} onChange={setDate} />
        <DatePicker label="Ngày &amp; giờ" value={dateTime} onChange={setDateTime} enableTime />
        <DatePicker
          label="Giới hạn (10–20/07/2026)"
          value={limited}
          onChange={setLimited}
          minDate={new Date(2026, 6, 10)}
          maxDate={new Date(2026, 6, 20)}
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

  return <DatePicker label="Settlement Date" value={date} onChange={setDate} enableTime />;
}`,
};
