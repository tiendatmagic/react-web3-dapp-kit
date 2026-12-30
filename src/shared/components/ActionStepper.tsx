import type { ReactNode } from 'react';
import { Check, Loader2, X } from 'lucide-react';

export type StepState = 'upcoming' | 'active' | 'loading' | 'done' | 'error';

export interface ActionStepItem {
  label: string;
  subtitle?: string;
  icon?: ReactNode;
  state?: StepState;
}

export interface ActionStepperProps {
  steps: readonly ActionStepItem[];
  activeIndex?: number;
  variant?: 'compact' | 'detailed';
  orientation?: 'auto' | 'horizontal' | 'vertical';
  clickable?: boolean;
  onStepClick?: (index: number, step: ActionStepItem) => void;
  className?: string;
}

function resolveState(step: ActionStepItem, index: number, activeIndex?: number): StepState {
  if (step.state) return step.state;
  if (activeIndex === undefined) return index === 0 ? 'active' : 'upcoming';
  if (index < activeIndex) return 'done';
  if (index === activeIndex) return 'active';
  return 'upcoming';
}

function CompactStepCircle({ index, state }: { index: number; state: StepState }) {
  if (state === 'done') {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
      </span>
    );
  }
  if (state === 'error') {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500 text-white">
        <X className="h-3.5 w-3.5" strokeWidth={2.5} />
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
        {index + 1}
      </span>
    );
  }
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
      {index + 1}
    </span>
  );
}

function DetailedStepNode({
  step,
  index,
  state,
}: {
  step: ActionStepItem;
  index: number;
  state: StepState;
}) {
  const circleCls =
    state === 'done'
      ? 'bg-primary text-white scale-105'
      : state === 'error'
        ? 'bg-rose-500 text-white scale-105'
        : state === 'active' || state === 'loading'
          ? 'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-white ring-4 ring-primary/20 scale-110'
          : 'bg-slate-100 text-slate-400 border border-slate-200 dark:bg-slate-800/80 dark:text-slate-500 dark:border-slate-700';

  return (
    <div className="relative z-10 h-10 w-10 shrink-0">
      {(state === 'active' || state === 'loading') && (
        <span
          className="animate-step-pulse pointer-events-none absolute inset-0 rounded-full bg-primary/35"
          aria-hidden="true"
        />
      )}
      <div
        className={`relative z-10 flex h-10 w-10 transform-gpu items-center justify-center rounded-full text-sm font-extrabold shadow-xs select-none transition-[transform,scale,box-shadow,background-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${circleCls}`}
      >
        <span
          aria-hidden={state !== 'done'}
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-[transform,scale,opacity] duration-200 ease-[cubic-bezier(0.34,1.35,0.64,1)] ${
            state === 'done' ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}
        >
          <Check className="h-5 w-5 text-white" strokeWidth={3} />
        </span>
        <span
          aria-hidden={state !== 'error'}
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-[transform,scale,opacity] duration-200 ease-[cubic-bezier(0.34,1.35,0.64,1)] ${
            state === 'error' ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}
        >
          <X className="h-5 w-5 text-white" strokeWidth={3} />
        </span>
        <span
          aria-hidden={state !== 'loading'}
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-[transform,scale,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            state === 'loading' ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}
        >
          <Loader2 className="h-5 w-5 animate-spin text-white" strokeWidth={2.5} />
        </span>
        <span
          aria-hidden={state === 'done' || state === 'error' || state === 'loading'}
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-[transform,scale,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            state === 'done' || state === 'error' || state === 'loading'
              ? 'scale-50 opacity-0'
              : 'scale-100 opacity-100'
          }`}
        >
          {step.icon ? (
            <span className="flex h-5 w-5 items-center justify-center">{step.icon}</span>
          ) : (
            <span>{index + 1}</span>
          )}
        </span>
      </div>
    </div>
  );
}

function DetailedStepLabel({
  step,
  state,
  vertical,
}: {
  step: ActionStepItem;
  state: StepState;
  vertical: boolean;
}) {
  const titleColor =
    state === 'active' || state === 'loading'
      ? 'text-primary font-black'
      : state === 'done'
        ? 'text-slate-800 dark:text-slate-200'
        : state === 'error'
          ? 'text-rose-600 dark:text-rose-400'
          : 'text-slate-400 dark:text-slate-500';

  return (
    <div className={vertical ? 'min-w-0 flex-1 pt-1' : 'mt-3 w-full min-w-0'}>
      <span
        className={`block leading-tight font-extrabold tracking-tight break-words ${
          vertical ? 'text-sm' : 'text-xs sm:text-sm'
        } ${titleColor}`}
      >
        {step.label}
      </span>
      {step.subtitle && (
        <span className="mt-1 block text-xs leading-snug font-semibold break-words text-slate-400 dark:text-slate-500">
          {step.subtitle}
        </span>
      )}
    </div>
  );
}

export function ActionStepper({
  steps,
  activeIndex,
  variant = 'compact',
  orientation = 'auto',
  clickable = false,
  onStepClick,
  className = '',
}: ActionStepperProps) {
  if (variant === 'detailed') {
    const resolved = steps.map((step, index) => ({
      step,
      index,
      state: resolveState(step, index, activeIndex),
    }));

    const isLineDone = (index: number) => {
      if (activeIndex !== undefined && steps[index].state === undefined) {
        return index < activeIndex;
      }
      return resolved[index].state === 'done';
    };

    const handleSelect = (index: number, step: ActionStepItem) => {
      if (!clickable) return;
      onStepClick?.(index, step);
    };

    const renderHorizontal = (hiddenOnMobile: boolean) => (
      <div
        className={`${
          hiddenOnMobile ? 'hidden sm:flex' : 'flex overflow-x-auto no-scrollbar pb-2 sm:pb-1 px-1 -mx-1'
        } relative w-full min-w-0 flex-row flex-nowrap items-start justify-between pt-2`}
      >
        {resolved.map(({ step, index, state }) => {
          const isLast = index === resolved.length - 1;
          return (
            <div
              key={`${step.label}-${index}`}
              role={clickable ? 'button' : undefined}
              tabIndex={clickable ? 0 : undefined}
              onClick={() => handleSelect(index, step)}
              onKeyDown={(e) => {
                if (clickable && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  handleSelect(index, step);
                }
              }}
              className={`group relative flex flex-1 flex-col items-center px-2 text-center ${
                hiddenOnMobile ? 'min-w-0' : 'min-w-[120px] shrink-0 sm:shrink'
              } ${clickable ? 'cursor-pointer' : ''}`}
            >
              {!isLast && (
                <div className="pointer-events-none absolute top-5 left-[calc(50%+20px)] z-0 h-0.5 w-[calc(100%-40px)] overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <div
                    className={`h-full w-full origin-left transform-gpu bg-primary transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isLineDone(index) ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </div>
              )}
              <DetailedStepNode step={step} index={index} state={state} />
              <DetailedStepLabel step={step} state={state} vertical={false} />
            </div>
          );
        })}
      </div>
    );

    const renderVertical = (hiddenOnDesktop: boolean) => (
      <div
        className={`${
          hiddenOnDesktop ? 'flex sm:hidden gap-6' : 'flex gap-6 sm:gap-8'
        } relative w-full flex-col`}
      >
        {resolved.map(({ step, index, state }) => {
          const isLast = index === resolved.length - 1;
          return (
            <div
              key={`${step.label}-${index}`}
              role={clickable ? 'button' : undefined}
              tabIndex={clickable ? 0 : undefined}
              onClick={() => handleSelect(index, step)}
              onKeyDown={(e) => {
                if (clickable && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  handleSelect(index, step);
                }
              }}
              className={`group relative flex w-full min-w-0 flex-row items-start gap-4 ${
                clickable ? 'cursor-pointer' : ''
              }`}
            >
              {!isLast && (
                <div
                  className={`pointer-events-none absolute top-10 left-5 z-0 w-0.5 -translate-x-1/2 overflow-hidden bg-slate-200 dark:bg-slate-800 ${
                    hiddenOnDesktop ? 'h-[calc(100%-16px)]' : 'h-[calc(100%-16px)] sm:h-[calc(100%-8px)]'
                  }`}
                >
                  <div
                    className={`h-full w-full origin-top transform-gpu bg-primary transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isLineDone(index) ? 'scale-y-100' : 'scale-y-0'
                    }`}
                  />
                </div>
              )}
              <DetailedStepNode step={step} index={index} state={state} />
              <DetailedStepLabel step={step} state={state} vertical />
            </div>
          );
        })}
      </div>
    );

    return (
      <div className={`relative w-full select-none ${className}`.trim()}>
        {orientation === 'auto' && (
          <>
            {renderVertical(true)}
            {renderHorizontal(true)}
          </>
        )}
        {orientation === 'horizontal' && renderHorizontal(false)}
        {orientation === 'vertical' && renderVertical(false)}
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col gap-2 rounded-xl border border-slate-200/60 bg-slate-50/80 px-2.5 py-2.5 min-[380px]:flex-row min-[380px]:items-center min-[400px]:px-3 dark:border-slate-800/60 dark:bg-slate-900/50 ${className}`.trim()}
    >
      {steps.map((step, index) => {
        const state = resolveState(step, index, activeIndex);
        const isLast = index === steps.length - 1;
        const lineCompleted = state === 'done';

        return (
          <div key={`${step.label}-${index}`} className={`flex min-w-0 items-center gap-2 ${isLast ? '' : 'flex-1'}`}>
            <CompactStepCircle index={index} state={state} />
            <span
              className={`truncate text-xs font-bold ${
                state === 'done'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : state === 'error'
                    ? 'text-rose-600 dark:text-rose-400'
                    : state === 'active' || state === 'loading'
                      ? 'text-slate-900 dark:text-white'
                      : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {step.label}
            </span>
            {!isLast && (
              <div
                className={`hidden h-0.5 flex-1 rounded-full min-[380px]:block ${
                  lineCompleted ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-700'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
