import { useState } from 'react';
import { Card, Input, QRCode, Switch, TabGroup, type QrDotStyle, type QrErrorCorrectionLevel, type QrStatus } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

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

export const qRCodeDemoEntry: ComponentDemoEntry = {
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
};
