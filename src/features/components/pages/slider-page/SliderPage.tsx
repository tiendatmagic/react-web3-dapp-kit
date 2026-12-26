import { useState } from 'react';
import { Card, Slider, type SliderRangeValue } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function SliderDemo() {
  const [slippage, setSlippage] = useState(25);
  const [gasLimit, setGasLimit] = useState(210000);
  const [priceRange, setPriceRange] = useState<SliderRangeValue>([20, 75]);
  const [yieldRange, setYieldRange] = useState<SliderRangeValue>([10, 40]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-6">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Single Slider (Thang tùy chỉnh, Marks &amp; Disabled)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Minh họa presets, marks, valueLabelDisplay=&quot;always&quot;, min/max/step riêng và trạng thái disabled.
          </p>
        </div>

        <Slider
          label="Slippage Tolerance (Presets & Always Label)"
          value={slippage}
          onChange={setSlippage}
          min={0}
          max={100}
          step={5}
          marks
          presets={[10, 25, 50, 75]}
          valueLabelDisplay="always"
          formatValue={(v) => `${(v / 10).toFixed(1)}%`}
        />

        <Slider
          label="Gas Limit (min 21,000 – max 500,000)"
          value={gasLimit}
          onChange={setGasLimit}
          min={21000}
          max={500000}
          step={1000}
          formatValue={(v) => v.toLocaleString('en-US')}
        />

        <Slider
          label="Disabled Slider"
          value={60}
          onChange={() => {}}
          disabled
          marks
        />
      </Card>

      <Card className="space-y-6">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Range Slider (Cơ bản &amp; minGap + Marks)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Kéo hai đầu để chọn khoảng giá trị kèm formatValue, step và khoảng cách tối thiểu minGap.
          </p>
        </div>

        <Slider
          range
          label="Khoảng phân bổ (%) — Cơ bản (step 5)"
          value={priceRange}
          onChange={setPriceRange}
          min={0}
          max={100}
          step={5}
          formatValue={(v) => `${v}%`}
        />

        <Slider
          range
          label="Khung lãi suất APY (minGap 10, marks)"
          value={yieldRange}
          onChange={setYieldRange}
          min={0}
          max={60}
          step={5}
          minGap={10}
          marks
          valueLabelDisplay="always"
          formatValue={(v) => `${v}%`}
        />

        <div className="space-y-0.5 rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
          <div>priceRange = [{priceRange[0]}%, {priceRange[1]}%]</div>
          <div>yieldRange = [{yieldRange[0]}%, {yieldRange[1]}%]</div>
        </div>
      </Card>
    </div>
  );
}

export const sliderDemoEntry: ComponentDemoEntry = {
  fileName: 'SliderDemo.tsx',
  Demo: SliderDemo,
  code: `import { useState } from 'react';
import { Slider, type SliderRangeValue } from '@/shared/components';

export function SliderDemo() {
  const [slippage, setSlippage] = useState(25);
  const [range, setRange] = useState<SliderRangeValue>([20, 75]);

  return (
    <div className="space-y-6">
      <Slider
        label="Slippage"
        value={slippage}
        onChange={setSlippage}
        marks
        presets={[10, 25, 50, 75]}
        valueLabelDisplay="always"
        formatValue={(v) => \`\${(v / 10).toFixed(1)}%\`}
      />
      <Slider
        range
        label="Range"
        value={range}
        onChange={setRange}
        step={5}
        minGap={10}
        marks
        formatValue={(v) => \`\${v}%\`}
      />
    </div>
  );
}`,
};
