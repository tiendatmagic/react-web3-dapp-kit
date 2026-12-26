import { useState } from 'react';
import { ActionStepper, Button, Card, type StepState } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function ActionStepperDemo() {
  const [step1, setStep1] = useState<StepState>('done');
  const [step2, setStep2] = useState<StepState>('loading');

  return (
    <Card className="max-w-xl space-y-5">
      <ActionStepper
        steps={[
          { label: 'Approve USDT', state: step1 },
          { label: 'Confirm Transfer', state: step2 },
        ]}
      />

      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant={step1 === 'active' ? 'primary' : 'outline'}
          onClick={() => {
            setStep1('active');
            setStep2('upcoming');
          }}
        >
          Chờ Approve
        </Button>
        <Button
          size="sm"
          variant={step1 === 'loading' ? 'primary' : 'outline'}
          onClick={() => {
            setStep1('loading');
            setStep2('upcoming');
          }}
        >
          Đang Approve
        </Button>
        <Button
          size="sm"
          variant={step2 === 'loading' ? 'primary' : 'outline'}
          onClick={() => {
            setStep1('done');
            setStep2('loading');
          }}
        >
          Đang Confirm
        </Button>
        <Button
          size="sm"
          variant={step2 === 'done' ? 'primary' : 'outline'}
          onClick={() => {
            setStep1('done');
            setStep2('done');
          }}
        >
          Hoàn tất
        </Button>
      </div>
    </Card>
  );
}

export const actionStepperDemoEntry: ComponentDemoEntry = {
  fileName: 'ActionStepperDemo.tsx',
  Demo: ActionStepperDemo,
  code: `import { ActionStepper } from '@/shared/components';

export function ActionStepperDemo() {
  return (
    <ActionStepper
      steps={[
        { label: 'Approve USDT', state: 'done' },
        { label: 'Confirm Transfer', state: 'loading' },
      ]}
    />
  );
}`,
};
