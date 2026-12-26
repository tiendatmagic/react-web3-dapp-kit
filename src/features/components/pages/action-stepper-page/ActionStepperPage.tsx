import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  KeyRound,
  Layers,
  Play,
  RotateCcw,
  Wallet,
} from 'lucide-react';
import {
  ActionStepper,
  Badge,
  Button,
  ButtonGroup,
  Card,
  type ActionStepItem,
  type StepState,
} from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function ActionStepperDemo() {
  const [activeStep, setActiveStep] = useState(0);
  const [hasError, setHasError] = useState(false);

  const [compactIndex, setCompactIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timersRef = useRef<number[]>([]);

  const detailedSteps: ActionStepItem[] = [
    {
      label: 'Phê Duyệt Token',
      subtitle: 'Ủy quyền hợp đồng thông minh',
      icon: <KeyRound className="h-5 w-5" strokeWidth={2} />,
      state: hasError && activeStep === 0 ? 'error' : undefined,
    },
    {
      label: 'Nạp Thanh Khoản',
      subtitle: 'Nạp tiền vào bể thanh khoản',
      icon: <Wallet className="h-5 w-5" strokeWidth={2} />,
      state: hasError && activeStep === 1 ? 'error' : undefined,
    },
    {
      label: 'Đúc LP NFT',
      subtitle: 'Nhận NFT bằng chứng',
      icon: <Layers className="h-5 w-5" strokeWidth={2} />,
      state: hasError && activeStep === 2 ? 'error' : undefined,
    },
    {
      label: 'Hoàn Tất',
      subtitle: 'Hoàn tất quy trình',
      state: hasError && activeStep === 3 ? 'error' : undefined,
    },
  ];

  const presets: { label: string; states: [StepState, StepState]; desc: string }[] = [
    { label: 'Chờ Approve', states: ['active', 'upcoming'], desc: 'Người dùng cần ký cấp quyền chi tiêu token.' },
    { label: 'Đang Approve', states: ['loading', 'upcoming'], desc: 'Giao dịch Approve đang chờ xác nhận trên chuỗi.' },
    { label: 'Chờ Swap', states: ['done', 'active'], desc: 'Approve hoàn tất, sẵn sàng thực thi giao dịch chính.' },
    { label: 'Đang Swap', states: ['done', 'loading'], desc: 'Giao dịch Swap đang được xử lý.' },
    { label: 'Hoàn tất', states: ['done', 'done'], desc: 'Cả 2 bước đã hoàn thành thành công.' },
  ];

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  function runAutoPlay() {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setPlaying(true);
    setCompactIndex(0);
    [1, 2, 3, 4].forEach((idx) => {
      const id = window.setTimeout(() => {
        setCompactIndex(idx);
        if (idx === 4) setPlaying(false);
      }, idx * 950);
      timersRef.current.push(id);
    });
  }

  const currentCompact = presets[compactIndex];

  return (
    <div className="space-y-6">
      <Card className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Layers className="h-4 w-4 text-primary" strokeWidth={2.2} />
              Quy trình nhiều bước (4 Bước Web3 — Detailed)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Quy trình tuyến tính với icon trạng thái, vòng nhịp active, subtitle, clickable và hỗ trợ trạng thái error.
            </p>
          </div>
          <Button
            size="sm"
            variant={hasError ? 'danger' : 'danger-light'}
            onClick={() => setHasError((prev) => !prev)}
          >
            <AlertTriangle className="h-3.5 w-3.5" strokeWidth={2} />
            {hasError ? 'Tắt trạng thái lỗi' : 'Giả lập lỗi'}
          </Button>
        </div>

        <ActionStepper
          variant="detailed"
          orientation="auto"
          steps={detailedSteps}
          activeIndex={activeStep}
          clickable
          onStepClick={(idx) => {
            setHasError(false);
            setActiveStep(idx);
          }}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <Button
            size="sm"
            variant="cancel"
            disabled={activeStep === 0}
            onClick={() => {
              setHasError(false);
              setActiveStep((s) => Math.max(0, s - 1));
            }}
          >
            ← Bước Trước
          </Button>

          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Đang hoạt động: <strong className="text-primary">{activeStep + 1} / {detailedSteps.length}</strong>
          </span>

          <Button
            size="sm"
            variant="primary"
            disabled={activeStep >= detailedSteps.length - 1}
            onClick={() => {
              setHasError(false);
              setActiveStep((s) => Math.min(detailedSteps.length - 1, s + 1));
            }}
          >
            Bước Tiếp Theo →
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Bố cục dọc (orientation=&quot;vertical&quot;)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Nhấn trực tiếp vào từng bước để chuyển đổi trạng thái.
            </p>
          </div>

          <ActionStepper
            variant="detailed"
            orientation="vertical"
            steps={detailedSteps}
            activeIndex={activeStep}
            clickable
            onStepClick={(idx) => {
              setHasError(false);
              setActiveStep(idx);
            }}
          />
        </Card>

        <Card className="space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Compact Mode (2-Step Approve → Swap)
              </h2>
              <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                Thanh 1 hàng nhỏ gọn dùng trong modal hoặc thẻ giao dịch nhanh.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="primary" loading={playing} onClick={runAutoPlay}>
                <Play className="h-3.5 w-3.5" strokeWidth={2} />
                Auto-play
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  timersRef.current.forEach((id) => window.clearTimeout(id));
                  setPlaying(false);
                  setCompactIndex(0);
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} />
                Reset
              </Button>
            </div>
          </div>

          <ButtonGroup
            size="sm"
            options={presets.map((p, i) => ({ label: p.label, value: i }))}
            value={compactIndex}
            onChange={(val) => {
              setPlaying(false);
              setCompactIndex(Number(Array.isArray(val) ? val[0] : val));
            }}
          />

          <ActionStepper
            variant="compact"
            steps={[
              { label: '1. Approve Token', state: currentCompact.states[0] },
              { label: '2. Execute Swap', state: currentCompact.states[1] },
            ]}
          />

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-100 px-3.5 py-2.5 text-xs text-slate-600 dark:bg-slate-950/40 dark:text-slate-300">
            <span>{currentCompact.desc}</span>
            <Badge variant={compactIndex === 4 ? 'success' : 'primary'} size="sm">
              [{currentCompact.states[0]}, {currentCompact.states[1]}]
            </Badge>
          </div>
        </Card>
      </div>
    </div>
  );
}

export const actionStepperDemoEntry: ComponentDemoEntry = {
  fileName: 'ActionStepperDemo.tsx',
  Demo: ActionStepperDemo,
  code: `import { useState } from 'react';
import { KeyRound, Layers, Wallet } from 'lucide-react';
import { ActionStepper } from '@/shared/components';

export function ActionStepperDemo() {
  const [active, setActive] = useState(1);

  return (
    <ActionStepper
      variant="detailed"
      orientation="auto"
      activeIndex={active}
      clickable
      onStepClick={(idx) => setActive(idx)}
      steps={[
        { label: 'Phê Duyệt Token', subtitle: 'Ủy quyền hợp đồng', icon: <KeyRound className="h-5 w-5" /> },
        { label: 'Nạp Thanh Khoản', subtitle: 'Nạp tiền vào pool', icon: <Wallet className="h-5 w-5" /> },
        { label: 'Đúc LP NFT', subtitle: 'Nhận NFT bằng chứng', icon: <Layers className="h-5 w-5" /> },
        { label: 'Hoàn Tất', subtitle: 'Hoàn tất quy trình' },
      ]}
    />
  );
}`,
};
