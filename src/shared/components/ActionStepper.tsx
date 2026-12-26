import { Check, Loader2 } from 'lucide-react';

export type StepState = 'upcoming' | 'active' | 'loading' | 'done';

export interface ActionStepItem {
  label: string;
  state: StepState;
}

export interface ActionStepperProps {
  steps: [ActionStepItem, ActionStepItem];
  className?: string;
}

function StepCircle({ index, state }: { index: number; state: StepState }) {
  if (state === 'done') {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
      </span>
    );
  }
  if (state === 'loading') {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-white">
        <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2.5} />
      </span>
    );
  }
  if (state === 'active') {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-white">
        {index}
      </span>
    );
  }
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
      {index}
    </span>
  );
}

export function ActionStepper({ steps, className = '' }: ActionStepperProps) {
  const [first, second] = steps;
  const lineCompleted = first.state === 'done';

  return (
    <div
      className={`flex flex-col gap-2 rounded-xl border border-slate-200/60 bg-slate-50/80 px-2.5 py-2.5 min-[380px]:flex-row min-[380px]:items-center min-[400px]:px-3 dark:border-slate-800/60 dark:bg-slate-900/50 ${className}`}
    >
      <div className="flex min-w-0 items-center gap-2">
        <StepCircle index={1} state={first.state} />
        <span
          className={`truncate text-xs font-bold ${
            first.state === 'done'
              ? 'text-emerald-600 dark:text-emerald-400'
              : first.state === 'active' || first.state === 'loading'
                ? 'text-slate-900 dark:text-white'
                : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {first.label}
        </span>
      </div>

      <div
        className={`hidden h-0.5 flex-1 rounded-full min-[380px]:block ${
          lineCompleted ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-700'
        }`}
      />

      <div className="flex min-w-0 items-center gap-2">
        <StepCircle index={2} state={second.state} />
        <span
          className={`truncate text-xs font-bold ${
            second.state === 'done'
              ? 'text-emerald-600 dark:text-emerald-400'
              : second.state === 'active' || second.state === 'loading'
                ? 'text-slate-900 dark:text-white'
                : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {second.label}
        </span>
      </div>
    </div>
  );
}
