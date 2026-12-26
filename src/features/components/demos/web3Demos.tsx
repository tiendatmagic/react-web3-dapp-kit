import { useState } from 'react';
import {
  ActionStepper,
  Button,
  Card,
  ConnectWalletButton,
  Input,
  LanguageSelector,
  NetworkBadge,
  QRCode,
  Switch,
  TabGroup,
  ThemeSwitcher,
  type QrDotStyle,
  type QrErrorCorrectionLevel,
  type QrStatus,
  type StepState,
} from '@/shared/components';
import type { ComponentDemoEntry } from './types';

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

function QRCodeDemo() {
  const [value, setValue] = useState('0x71C7656EC7ab88b098defB751B7401B5f6d8976F');
  const [dotStyle, setDotStyle] = useState<QrDotStyle>('rounded');
  const [level, setLevel] = useState<QrErrorCorrectionLevel>('M');
  const [status, setStatus] = useState<QrStatus>('active');
  const [showLogo, setShowLogo] = useState(true);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-5">
        <div>
          <h3 className="text-base font-extrabold text-slate-800 dark:text-white">
            Mã QR nhận tiền ví Web3
          </h3>
          <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Sinh SVG thuần không cần package ngoài, hỗ trợ copy và tải PNG/SVG.
          </p>
        </div>

        <Input
          label="Địa chỉ ví hoặc URI"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="0x... hoặc ethereum:0x..."
        />

        <div className="flex flex-wrap items-end gap-4">
          <div className="space-y-1.5">
            <span className="form-label">Kiểu điểm (dotStyle)</span>
            <div className="w-fit">
              <TabGroup
                size="sm"
                value={dotStyle}
                onChange={setDotStyle}
                options={[
                  { value: 'square', label: 'Square' },
                  { value: 'rounded', label: 'Rounded' },
                ]}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="form-label">Sửa lỗi (level)</span>
            <div className="w-fit">
              <TabGroup
                size="sm"
                value={level}
                onChange={setLevel}
                options={[
                  { value: 'L', label: 'L' },
                  { value: 'M', label: 'M' },
                  { value: 'Q', label: 'Q' },
                  { value: 'H', label: 'H' },
                ]}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="form-label">Trạng thái</span>
            <div className="w-fit">
              <TabGroup
                size="sm"
                value={status}
                onChange={setStatus}
                options={[
                  { value: 'active', label: 'Active' },
                  { value: 'loading', label: 'Loading' },
                  { value: 'expired', label: 'Expired' },
                ]}
              />
            </div>
          </div>

          <Switch checked={showLogo} onChange={setShowLogo} type="inline" label="Hiện logo" />
        </div>
      </Card>

      <Card className="flex items-center justify-center">
        <QRCode
          value={value}
          size={210}
          dotStyle={dotStyle}
          level={level}
          status={status}
          showAppLogo={showLogo}
          copyable
          downloadable
          label={value}
          fileName="react-web3-wallet-qr"
          onRefresh={() => setStatus('active')}
        />
      </Card>
    </div>
  );
}

function WalletControlsDemo() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Card className="space-y-3">
        <span className="form-label">Connect Wallet Button</span>
        <div className="pt-1">
          <ConnectWalletButton />
        </div>
      </Card>
      <Card className="space-y-3">
        <span className="form-label">Network Switcher</span>
        <div className="pt-1">
          <NetworkBadge />
        </div>
      </Card>
      <Card className="space-y-3">
        <span className="form-label">Language Selector (EN/VI)</span>
        <div className="pt-1">
          <LanguageSelector />
        </div>
      </Card>
      <Card className="space-y-3">
        <span className="form-label">Theme Switcher (Light/Dark)</span>
        <div className="pt-1">
          <ThemeSwitcher />
        </div>
      </Card>
    </div>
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
      size={200}
      dotStyle="rounded"
      level="M"
      showAppLogo
      copyable
      downloadable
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
