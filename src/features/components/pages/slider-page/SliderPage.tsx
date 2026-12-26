import { useState } from 'react';
import { Card, Slider, type SliderRangeValue } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function SliderDemo() {
  const [slippage, setSlippage] = useState(45);
  const [range, setRange] = useState<SliderRangeValue>([20, 75]);
  return (
    <Card className="max-w-lg space-y-6">
      <Slider
        label="Độ trượt giá (Slippage)"
        value={slippage}
        onChange={(v) => setSlippage(Number(v))}
        showValueLabel
        marks
        presets={[10, 25, 50, 75, 100]}
        formatValue={(v) => `${v}%`}
      />
      <Slider
        label="Khoảng giá thanh khoản (Range)"
        range
        minGap={10}
        value={range}
        onChange={(v) => setRange(v)}
        showValueLabel
      />
      <Slider
        label="Disabled"
        disabled
        value={35}
        onChange={() => {}}
        showValueLabel
      />
    </Card>
  );
}

export const sliderDemoEntry: ComponentDemoEntry = {
  fileName: 'SliderDemo.tsx',
  Demo: SliderDemo,
  code: `import { useState } from 'react';
import { Slider } from '@/shared/components';

export function SliderDemo() {
  const [value, setValue] = useState(45);

  return (
    <Slider
      label="Slippage"
      value={value}
      onChange={(v) => setValue(Number(v))}
      showValueLabel
      marks
      presets={[10, 25, 50, 75, 100]}
      formatValue={(v) => \`\${v}%\`}
    />
  );
}`,
};
