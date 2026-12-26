import { useState } from 'react';
import { Alert, Card, TimePickerField } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function toMinutes(value: string): number {
  const [h, m] = value.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

function formatDuration(start: string, end: string): string {
  let diff = toMinutes(end) - toMinutes(start);
  if (diff < 0) diff += 24 * 60;
  const hrs = Math.floor(diff / 60);
  const mins = diff % 60;
  return `${hrs} giờ ${mins} phút`;
}

function TimePickerDemo() {
  const [time1, setTime1] = useState('09:30');
  const [time2, setTime2] = useState('14:15');
  const [compactTime, setCompactTime] = useState('20:45');
  const [startTime, setStartTime] = useState('08:30');
  const [endTime, setEndTime] = useState('17:15');

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Standard, Step 15, Compact &amp; Disabled
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Hỗ trợ tùy chỉnh bước phút (minuteStep), chế độ gọn (compact) và trạng thái disabled.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TimePickerField label="Mỗi phút (step 1)" value={time1} onChange={setTime1} minuteStep={1} />
          <TimePickerField label="Mỗi 15 phút (step 15)" value={time2} onChange={setTime2} minuteStep={15} />
          <TimePickerField label="Compact Mode" value={compactTime} onChange={setCompactTime} compact />
          <TimePickerField label="Disabled" value="18:00" onChange={() => {}} disabled />
        </div>

        <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
          time1 = &quot;{time1}&quot; | time2 = &quot;{time2}&quot; | compact = &quot;{compactTime}&quot;
        </div>
      </Card>

      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Time Range (Start — End)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Kết hợp hai trường giờ/phút để tính tự động khoảng thời gian hoạt động.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TimePickerField label="Bắt đầu" value={startTime} onChange={setStartTime} minuteStep={15} />
          <TimePickerField label="Kết thúc" value={endTime} onChange={setEndTime} minuteStep={15} />
        </div>

        <div className="rounded-lg bg-primary/10 px-3.5 py-2.5 text-sm font-bold text-primary">
          Thời lượng: {formatDuration(startTime, endTime)} ({startTime} → {endTime})
        </div>

        <Alert type="info" variant="soft" size="sm" dismissible={false}>
          Nhấn trực tiếp vào ô giờ/phút và dùng phím mũi tên Lên/Xuống để tăng/giảm nhanh, hoặc mở popover để cuộn chọn.
        </Alert>
      </Card>
    </div>
  );
}

export const timePickerDemoEntry: ComponentDemoEntry = {
  fileName: 'TimePickerDemo.tsx',
  Demo: TimePickerDemo,
  code: `import { useState } from 'react';
import { TimePickerField } from '@/shared/components';

export function TimePickerDemo() {
  const [time, setTime] = useState('09:30');
  const [compactTime, setCompactTime] = useState('20:45');

  return (
    <div className="flex flex-wrap gap-4">
      <TimePickerField label="Daily Snapshot" value={time} onChange={setTime} minuteStep={15} />
      <TimePickerField label="Compact" value={compactTime} onChange={setCompactTime} compact />
    </div>
  );
}`,
};
