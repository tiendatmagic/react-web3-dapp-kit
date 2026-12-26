import { useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useToast } from '@/core/contexts/toast.context';
import { Button, Card, InputOtp } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function InputOtpDemo() {
  const { showToast } = useToast();
  const [standard, setStandard] = useState('123');
  const [countdown, setCountdown] = useState(0);
  const [pin, setPin] = useState('4829');
  const [showPin, setShowPin] = useState(false);
  const [alpha, setAlpha] = useState('AB9');
  const [invalidVal, setInvalidVal] = useState('99');
  const [isInvalid, setIsInvalid] = useState(true);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  function startResend() {
    setCountdown(30);
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (timerRef.current !== null) window.clearInterval(timerRef.current);
          timerRef.current = null;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }

  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Xác thực OTP &amp; Mã PIN
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Đầy đủ các chế độ: numeric, mask, alphanumeric, uppercase, onComplete, invalid shake, disabled và readOnly.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border border-slate-200/60 bg-slate-100/50 p-4 dark:border-slate-800/60 dark:bg-slate-900/40">
          <div>
            <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">
              1. OTP 6 chữ số (Standard &amp; onComplete)
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Tự nhảy ô, hỗ trợ paste &amp; hiệu ứng sóng khi nhập đủ mã.
            </span>
          </div>
          <InputOtp
            label="Mã xác thực 6 số"
            length={6}
            groupSize={3}
            showSeparator
            value={standard}
            onChange={setStandard}
            onComplete={(code) => showToast(`Đã nhập đủ mã OTP: ${code}`, 'success')}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-slate-500">
              value: <strong className="text-primary">{standard || '(empty)'}</strong>
            </span>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={() => setStandard('123456')}>
                Fill Wave
              </Button>
              <Button size="sm" variant="secondary" disabled={countdown > 0} onClick={startResend}>
                <RefreshCw className="h-3 w-3" strokeWidth={2.2} />
                {countdown > 0 ? `Gửi lại (${countdown}s)` : 'Gửi lại mã'}
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-xl border border-slate-200/60 bg-slate-100/50 p-4 dark:border-slate-800/60 dark:bg-slate-900/40">
          <div>
            <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">
              2. Mã PIN bảo mật (Masked · lg)
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Ẩn ký tự bằng dấu chấm, kích cỡ lớn lg.
            </span>
          </div>
          <InputOtp
            label="Mã PIN"
            length={4}
            groupSize={0}
            showSeparator={false}
            mask={!showPin}
            size="lg"
            value={pin}
            onChange={setPin}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-slate-500">
              PIN: <strong className="text-emerald-600 dark:text-emerald-400">{showPin ? pin : '••••'}</strong>
            </span>
            <Button size="sm" variant="secondary" onClick={() => setShowPin((p) => !p)}>
              {showPin ? 'Ẩn PIN' : 'Hiện PIN'}
            </Button>
          </div>
        </div>

        <div className="space-y-4 rounded-xl border border-slate-200/60 bg-slate-100/50 p-4 dark:border-slate-800/60 dark:bg-slate-900/40">
          <div>
            <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">
              3. Chữ &amp; số viết hoa (Alphanumeric · sm) &amp; ReadOnly
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Tự động chuyển sang in hoa, kích cỡ nhỏ sm.
            </span>
          </div>
          <InputOtp
            length={6}
            groupSize={3}
            type="alphanumeric"
            uppercase
            size="sm"
            value={alpha}
            onChange={setAlpha}
          />
          <InputOtp
            label="ReadOnly (type=any)"
            length={4}
            groupSize={0}
            type="any"
            size="sm"
            readOnly
            value="X7#2"
            onChange={() => {}}
          />
        </div>

        <div className="space-y-4 rounded-xl border border-slate-200/60 bg-slate-100/50 p-4 dark:border-slate-800/60 dark:bg-slate-900/40">
          <div>
            <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">
              4. Trạng thái lỗi (Shake) &amp; Disabled
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Rung lắc khi sai mã hoặc khóa toàn bộ ô nhập với disabled.
            </span>
          </div>
          <InputOtp
            length={4}
            groupSize={0}
            invalid={isInvalid}
            error={isInvalid ? 'Mã xác thực không chính xác.' : undefined}
            value={invalidVal}
            onChange={(val) => {
              setIsInvalid(false);
              setInvalidVal(val);
            }}
          />
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="danger" onClick={() => setIsInvalid((p) => !p)}>
              {isInvalid ? 'Bỏ lỗi' : 'Báo lỗi Shake'}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => { setIsInvalid(false); setInvalidVal(''); }}>
              Xóa
            </Button>
          </div>
          <InputOtp
            label="Disabled State"
            length={6}
            groupSize={3}
            showSeparator
            disabled
            size="sm"
            value="123456"
            onChange={() => {}}
          />
        </div>
      </div>
    </Card>
  );
}

export const inputOtpDemoEntry: ComponentDemoEntry = {
  fileName: 'InputOtpDemo.tsx',
  Demo: InputOtpDemo,
  code: `import { useState } from 'react';
import { InputOtp } from '@/shared/components';

export function InputOtpDemo() {
  const [otp, setOtp] = useState('123');

  return (
    <InputOtp
      label="Mã xác thực"
      length={6}
      groupSize={3}
      showSeparator
      value={otp}
      onChange={setOtp}
      onComplete={(code) => console.log('OTP:', code)}
    />
  );
}`,
};
