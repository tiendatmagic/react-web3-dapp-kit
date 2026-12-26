import { useState } from 'react';
import { Heart, MousePointerClick, Send, Sparkles } from 'lucide-react';
import { Card, Ripple, Slider, Switch } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

const COLOR_PRESETS = [
  { label: 'Teal', value: '#0d9488' },
  { label: 'Sky', value: '#0284c7' },
  { label: 'Rose', value: '#f43f5e' },
  { label: 'Amber', value: '#f59e0b' },
];

function RippleDemo() {
  const [color, setColor] = useState('#0d9488');
  const [centered, setCentered] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [unbounded, setUnbounded] = useState(false);
  const [duration, setDuration] = useState(600);
  const [opacity, setOpacity] = useState(0.28);
  const [radius, setRadius] = useState(0);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Vùng thử nghiệm trực tiếp
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Nhấn bất kỳ vị trí nào trên bề mặt nét đứt hoặc các nút thực tế bên dưới.
          </p>
        </div>

        <Ripple
          color={color}
          centered={centered}
          disabled={disabled}
          unbounded={unbounded}
          duration={duration}
          opacity={opacity}
          radius={radius > 0 ? radius : undefined}
          className="flex h-44 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-primary/40 bg-primary/5 select-none"
        >
          <MousePointerClick className="h-7 w-7 text-primary" strokeWidth={2} />
          <span className="text-sm font-bold text-primary">
            {disabled ? 'Ripple đang bị tắt (disabled=true)' : 'Chạm hoặc click để tạo gợn sóng'}
          </span>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {duration}ms · opacity {opacity.toFixed(2)}{radius > 0 ? ` · radius ${radius}px` : ''}
          </span>
        </Ripple>

        <div className="flex flex-wrap items-center gap-3">
          <Ripple color="#ffffff" duration={duration} opacity={0.35} className="rounded-xl">
            <button type="button" className="btn-primary btn-md">
              <Send className="h-4 w-4" strokeWidth={2} />
              Primary Button
            </button>
          </Ripple>

          <Ripple color={color} duration={duration} opacity={opacity} className="rounded-xl">
            <button type="button" className="btn-secondary btn-md">
              <Sparkles className="h-4 w-4" strokeWidth={2} />
              Secondary Button
            </button>
          </Ripple>

          <Ripple
            color="#f43f5e"
            centered
            unbounded
            duration={duration}
            opacity={0.32}
            className="rounded-xl"
          >
            <button type="button" className="btn-outline btn-icon" aria-label="Thích">
              <Heart className="h-4 w-4 text-rose-500" strokeWidth={2} />
            </button>
          </Ripple>
        </div>
      </Card>

      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Ripple Playground Controls
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Tùy chỉnh toàn bộ props của Ripple: centered, disabled, unbounded, color, duration, opacity và radius.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Switch type="inline" checked={centered} onChange={setCentered} label="centered" />
          <Switch type="inline" checked={unbounded} onChange={setUnbounded} label="unbounded" />
          <Switch type="inline" checked={disabled} onChange={setDisabled} label="disabled" />
        </div>

        <div className="space-y-2">
          <span className="form-label">Màu gợn sóng (color)</span>
          <div className="flex flex-wrap items-center gap-2">
            {COLOR_PRESETS.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => setColor(preset.value)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold select-none ${
                  color === preset.value
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: preset.value }} />
                {preset.label}
              </button>
            ))}
            <input
              type="color"
              aria-label="Chọn màu tùy ý"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="h-8 w-10 cursor-pointer rounded-lg border border-slate-200 bg-transparent p-0.5 dark:border-slate-700"
            />
          </div>
        </div>

        <div className="space-y-4">
          <Slider
            label="Thời gian hiệu ứng (duration ms)"
            min={200}
            max={2000}
            step={50}
            value={duration}
            onChange={setDuration}
            formatValue={(v) => `${v}ms`}
          />
          <Slider
            label="Độ trong suốt (opacity)"
            min={0.1}
            max={1}
            step={0.05}
            value={opacity}
            onChange={setOpacity}
            formatValue={(v) => v.toFixed(2)}
          />
          <Slider
            label="Bán kính cố định (radius px, 0 = tự động)"
            min={0}
            max={180}
            step={10}
            value={radius}
            onChange={setRadius}
            formatValue={(v) => (v === 0 ? 'auto' : `${v}px`)}
          />
        </div>
      </Card>
    </div>
  );
}

export const rippleDemoEntry: ComponentDemoEntry = {
  fileName: 'RippleDemo.tsx',
  Demo: RippleDemo,
  code: `import { Ripple } from '@/shared/components';

export function RippleDemo() {
  return (
    <Ripple
      color="#0d9488"
      duration={600}
      opacity={0.28}
      centered={false}
      unbounded={false}
      className="inline-block rounded-xl"
    >
      <button type="button" className="btn-outline btn-md">
        Click for ripple
      </button>
    </Ripple>
  );
}`,
};
