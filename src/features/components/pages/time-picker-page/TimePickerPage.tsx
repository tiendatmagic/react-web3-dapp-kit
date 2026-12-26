import { useState } from 'react';
import { Card, TimePickerField } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function TimePickerDemo() {
  const [time1, setTime1] = useState('09:30');
  const [time2, setTime2] = useState('14:15');
  return (
    <Card className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <TimePickerField label="Mỗi phút (step 1)" value={time1} onChange={setTime1} minuteStep={1} />
        <TimePickerField label="Mỗi 15 phút (step 15)" value={time2} onChange={setTime2} minuteStep={15} />
        <TimePickerField label="Disabled" value="18:00" onChange={() => {}} disabled />
      </div>
      <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        time1 = &quot;{time1}&quot; | time2 = &quot;{time2}&quot;
      </div>
    </Card>
  );
}

export const timePickerDemoEntry: ComponentDemoEntry = {
  fileName: 'TimePickerDemo.tsx',
  Demo: TimePickerDemo,
  code: `import { useState } from 'react';
import { TimePickerField } from '@/shared/components';

export function TimePickerDemo() {
  const [time, setTime] = useState('09:30');

  return <TimePickerField label="Daily Snapshot" value={time} onChange={setTime} minuteStep={15} />;
}`,
};
