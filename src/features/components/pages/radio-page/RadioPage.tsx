import { useState } from 'react';
import { Badge, Card, Radio } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function RadioDemo() {
  const [speed, setSpeed] = useState<'standard' | 'fast' | 'instant'>('fast');

  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Tốc độ xử lý giao dịch (Gas Speed)
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Hiển thị lựa chọn Radio kèm description, children tùy biến và các trạng thái disabled.
        </p>
      </div>

      <div className="space-y-3.5">
        <Radio
          name="gas"
          value="standard"
          checked={speed === 'standard'}
          onChange={() => setSpeed('standard')}
          label="Standard (~15 giây)"
          description="Phí gas tiết kiệm nhất, phù hợp cho giao dịch không gấp."
        />
        <Radio
          name="gas"
          value="fast"
          checked={speed === 'fast'}
          onChange={() => setSpeed('fast')}
          label="Fast (~5 giây)"
          description="Cân bằng tốt giữa tốc độ xác nhận và chi phí gas."
        >
          <Badge variant="primary" size="sm" className="mt-1">Khuyên dùng</Badge>
        </Radio>
        <Radio
          name="gas"
          value="instant"
          checked={speed === 'instant'}
          onChange={() => setSpeed('instant')}
          label="Instant (~2 giây)"
          description="Ưu tiên cao nhất để đưa giao dịch vào khối kế tiếp."
        />
        <div className="flex flex-wrap gap-6 pt-1">
          <Radio
            name="gas-disabled-1"
            value="locked-off"
            checked={false}
            disabled
            onChange={() => {}}
            label="Disabled (Unchecked)"
          />
          <Radio
            name="gas-disabled-2"
            value="locked-on"
            checked
            disabled
            onChange={() => {}}
            label="Disabled (Checked)"
          />
        </div>
      </div>

      <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        selected = &quot;{speed}&quot;
      </div>
    </Card>
  );
}

export const radioDemoEntry: ComponentDemoEntry = {
  fileName: 'RadioDemo.tsx',
  Demo: RadioDemo,
  code: `import { useState } from 'react';
import { Radio } from '@/shared/components';

export function RadioDemo() {
  const [speed, setSpeed] = useState('fast');

  return (
    <div className="space-y-3">
      <Radio
        name="gas"
        value="standard"
        checked={speed === 'standard'}
        onChange={() => setSpeed('standard')}
        label="Standard"
        description="Phí gas tiết kiệm nhất."
      />
      <Radio
        name="gas"
        value="fast"
        checked={speed === 'fast'}
        onChange={() => setSpeed('fast')}
        label="Fast"
        description="Cân bằng tốc độ và chi phí."
      />
    </div>
  );
}`,
};
