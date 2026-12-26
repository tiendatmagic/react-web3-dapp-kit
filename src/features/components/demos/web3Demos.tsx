import { useState } from 'react';
import {
  ActionStepper,
  Button,
  Card,
  ConnectWalletButton,
  LanguageSelector,
  NetworkBadge,
  QRCode,
  ThemeSwitcher,
  type StepState,
} from '@/shared/components';
import type { ComponentDemoEntry } from './types';

function ActionStepperDemo() {
  const [phase, setPhase] = useState<0 | 1 | 2>(1);
  const steps: [
    { label: string; state: StepState },
    { label: string; state: StepState },
  ] = [
    {
      label: 'Approve USDT',
      state: phase === 0 ? 'active' : 'done',
    },
    {
      label: 'Confirm Transfer',
      state: phase === 0 ? 'upcoming' : phase === 1 ? 'loading' : 'done',
    },
  ];

  return (
    <Card className="max-w-xl space-y-5">
      <ActionStepper steps={steps} />
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant={phase === 0 ? 'primary' : 'outline'} onClick={() => setPhase(0)}>
          Step 1
        </Button>
        <Button size="sm" variant={phase === 1 ? 'primary' : 'outline'} onClick={() => setPhase(1)}>
          Step 2
        </Button>
        <Button size="sm" variant={phase === 2 ? 'primary' : 'outline'} onClick={() => setPhase(2)}>
          Done
        </Button>
      </div>
    </Card>
  );
}

function QRCodeDemo() {
  return (
    <Card className="flex flex-wrap items-center gap-6">
      <QRCode value="0x71C7656EC7ab88b098defB751B7401B5f6d8976F" size={160} />
      <QRCode value="ethereum:0x71C7656EC7ab88b098defB751B7401B5f6d8976F" size={160} dotStyle="rounded" />
    </Card>
  );
}

function WalletControlsDemo() {
  return (
    <Card className="flex flex-wrap items-center gap-4">
      <ConnectWalletButton />
      <NetworkBadge />
      <LanguageSelector />
      <ThemeSwitcher />
    </Card>
  );
}

export const WEB3_DEMOS: Record<string, ComponentDemoEntry> = {
  'action-stepper': {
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
  },
  'qr-code': {
    fileName: 'QRCodeDemo.tsx',
    Demo: QRCodeDemo,
    code: `import { QRCode } from '@/shared/components';

export function QRCodeDemo() {
  return (
    <QRCode
      value="0x71C7656EC7ab88b098defB751B7401B5f6d8976F"
      size={160}
      dotStyle="rounded"
    />
  );
}`,
  },
  'wallet-controls': {
    fileName: 'WalletControlsDemo.tsx',
    Demo: WalletControlsDemo,
    code: `import {
  ConnectWalletButton,
  LanguageSelector,
  NetworkBadge,
  ThemeSwitcher,
} from '@/shared/components';

export function WalletControlsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ConnectWalletButton />
      <NetworkBadge />
      <LanguageSelector />
      <ThemeSwitcher />
    </div>
  );
}`,
  },
};
