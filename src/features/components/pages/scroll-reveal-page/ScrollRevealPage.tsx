import { useRef, useState } from 'react';
import {
  Button,
  ButtonGroup,
  Card,
  CountUpNumber,
  ProgressBar,
  ScrollReveal,
  useScrollProgress,
} from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function ScrollRevealDemo() {
  const [replayKey, setReplayKey] = useState(0);
  const [yOffset, setYOffset] = useState(24);
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useScrollProgress(sectionRef);
  const scrollPercent = Math.round(scrollProgress * 100);

  return (
    <div ref={sectionRef} className="space-y-6">
      <Card className="space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              ScrollReveal &amp; CountUpNumber
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Thử nghiệm khoảng trượt yOffset, hiệu ứng nối tiếp delayMs, và CountUpNumber với prefix / suffix / decimals / durationMs.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonGroup
              size="sm"
              options={[
                { label: 'y=12px', value: 12 },
                { label: 'y=24px', value: 24 },
                { label: 'y=40px', value: 40 },
              ]}
              value={yOffset}
              onChange={(val) => {
                setYOffset(Number(Array.isArray(val) ? val[0] : val));
                setReplayKey((k) => k + 1);
              }}
            />
            <Button size="sm" variant="primary" onClick={() => setReplayKey((k) => k + 1)}>
              Replay animation
            </Button>
          </div>
        </div>

        <div key={replayKey} className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <ScrollReveal delayMs={0} yOffset={yOffset}>
            <div className="rounded-xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/40">
              <div className="text-2xl font-black text-primary">
                <CountUpNumber target={52} prefix="+" durationMs={900} />
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-500">Shared Components</div>
            </div>
          </ScrollReveal>
          <ScrollReveal delayMs={120} yOffset={yOffset}>
            <div className="rounded-xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/40">
              <div className="text-2xl font-black text-emerald-500">
                <CountUpNumber target={99.9} decimals={1} suffix="%" durationMs={1100} />
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-500">RPC Fallback Uptime</div>
            </div>
          </ScrollReveal>
          <ScrollReveal delayMs={240} yOffset={yOffset}>
            <div className="rounded-xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/40">
              <div className="text-2xl font-black text-sky-500">
                <CountUpNumber target={7} suffix=" Chains" durationMs={700} />
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-500">EVM Multi-Chain</div>
            </div>
          </ScrollReveal>
        </div>
      </Card>

      <Card className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              useScrollProgress(ref) Hook
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Theo dõi tỷ lệ cuộn vùng nội dung theo thời gian thực (0 → 1).
            </p>
          </div>
          <span className="font-mono text-sm font-black text-primary">{scrollPercent}%</span>
        </div>
        <ProgressBar value={scrollPercent} size="sm" ariaLabel="Tiến độ cuộn trang" />
      </Card>
    </div>
  );
}

export const scrollRevealDemoEntry: ComponentDemoEntry = {
  fileName: 'ScrollRevealDemo.tsx',
  Demo: ScrollRevealDemo,
  code: `import { useRef } from 'react';
import { CountUpNumber, ScrollReveal, useScrollProgress } from '@/shared/components';

export function ScrollRevealDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(ref);

  return (
    <div ref={ref}>
      <ScrollReveal delayMs={100} yOffset={24}>
        <div className="text-3xl font-black">
          <CountUpNumber target={99.9} decimals={1} suffix="%" durationMs={1000} />
        </div>
        <p className="text-xs text-slate-500">Scroll: {Math.round(progress * 100)}%</p>
      </ScrollReveal>
    </div>
  );
}`,
};
