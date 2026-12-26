import { useState } from 'react';
import {
  ButtonGroup,
  Card,
  Input,
  QRCode,
  Slider,
  Switch,
  type QrDotStyle,
  type QrErrorCorrectionLevel,
  type QrStatus,
} from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function QrCodeDemo() {
  const [qrValue, setQrValue] = useState('https://ethereum.org');
  const [dotStyle, setDotStyle] = useState<QrDotStyle>('rounded');
  const [level, setLevel] = useState<QrErrorCorrectionLevel>('H');
  const [status, setStatus] = useState<QrStatus>('active');
  const [showLogo, setShowLogo] = useState(true);
  const [copyable, setCopyable] = useState(true);
  const [downloadable, setDownloadable] = useState(true);
  const [size, setSize] = useState(180);
  const [margin, setMargin] = useState(2);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Wallet QR Interactive Controls
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Tùy chỉnh nội dung, dotStyle, error level, size, margin, logo, copyable và downloadable.
          </p>
        </div>

        <Input label="Nội dung mã QR" value={qrValue} onChange={(e) => setQrValue(e.target.value)} />

        <div className="flex flex-wrap gap-4">
          <div className="space-y-1.5">
            <span className="form-label">Dot Style</span>
            <ButtonGroup
              size="sm"
              options={[
                { label: 'Square', value: 'square' },
                { label: 'Rounded', value: 'rounded' },
              ]}
              value={dotStyle}
              onChange={(val) =>
                setDotStyle(String(Array.isArray(val) ? val[0] : val) as QrDotStyle)
              }
            />
          </div>
          <div className="space-y-1.5">
            <span className="form-label">Correction Level</span>
            <ButtonGroup
              size="sm"
              options={[
                { label: 'L', value: 'L' },
                { label: 'M', value: 'M' },
                { label: 'Q', value: 'Q' },
                { label: 'H', value: 'H' },
              ]}
              value={level}
              onChange={(val) =>
                setLevel(String(Array.isArray(val) ? val[0] : val) as QrErrorCorrectionLevel)
              }
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Slider label="Size (px)" min={120} max={240} step={10} value={size} onChange={setSize} />
          <Slider label="Margin" min={0} max={6} step={1} value={margin} onChange={setMargin} />
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Switch type="inline" checked={showLogo} onChange={setShowLogo} label="showAppLogo" />
          <Switch type="inline" checked={copyable} onChange={setCopyable} label="copyable" />
          <Switch type="inline" checked={downloadable} onChange={setDownloadable} label="downloadable" />
        </div>
      </Card>

      <div className="space-y-6">
        <Card className="flex flex-col items-center justify-center gap-3 py-6">
          <QRCode
            value={qrValue || 'https://example.com'}
            size={size}
            margin={margin}
            dotStyle={dotStyle}
            level={level}
            status={status}
            showAppLogo={showLogo}
            copyable={copyable}
            downloadable={downloadable}
            label="Scan to receive or open link"
            onRefresh={() => setStatus('active')}
          />
        </Card>

        <Card className="space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Status States
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Kiểm thử 3 trạng thái active, loading và expired (kèm nút refresh).
            </p>
          </div>
          <ButtonGroup
            size="sm"
            options={[
              { label: 'Active', value: 'active' },
              { label: 'Loading', value: 'loading' },
              { label: 'Expired', value: 'expired' },
            ]}
            value={status}
            onChange={(val) =>
              setStatus(String(Array.isArray(val) ? val[0] : val) as QrStatus)
            }
          />
        </Card>
      </div>

      <Card className="space-y-4 lg:col-span-2">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Styled Variants (fgColor / bgColor &amp; centerLogoUrl)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Phối màu thương hiệu trực tiếp qua fgColor, bgColor và truyền logo tùy chỉnh bằng centerLogoUrl.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col items-center rounded-xl border border-slate-200/60 p-4 dark:border-slate-800/60">
            <QRCode
              value="0x7a52...2222"
              size={140}
              dotStyle="rounded"
              fgColor="#0d9488"
              bgColor="#f0fdfa"
              centerLogoUrl="/logo.svg"
              label="Teal Rounded + Logo"
            />
          </div>
          <div className="flex flex-col items-center rounded-xl border border-slate-200/60 p-4 dark:border-slate-800/60">
            <QRCode
              value="https://arbitrum.io"
              size={140}
              dotStyle="square"
              fgColor="#0284c7"
              bgColor="#f0f9ff"
              label="Sky Sharp"
            />
          </div>
          <div className="flex flex-col items-center rounded-xl border border-slate-200/60 p-4 dark:border-slate-800/60">
            <QRCode
              value="https://bscscan.com"
              size={140}
              dotStyle="rounded"
              fgColor="#f8fafc"
              bgColor="#0f172a"
              label="Dark Surface"
            />
          </div>
        </div>
      </Card>
    </div>
  );
}

export const qrCodeDemoEntry: ComponentDemoEntry = {
  fileName: 'QrCodeDemo.tsx',
  Demo: QrCodeDemo,
  code: `import { QRCode } from '@/shared/components';

export function QrCodeDemo() {
  return (
    <QRCode
      value="https://ethereum.org"
      size={180}
      margin={2}
      dotStyle="rounded"
      level="H"
      fgColor="#0d9488"
      bgColor="#f0fdfa"
      showAppLogo
      copyable
      downloadable
      label="Scan QR"
    />
  );
}`,
};
