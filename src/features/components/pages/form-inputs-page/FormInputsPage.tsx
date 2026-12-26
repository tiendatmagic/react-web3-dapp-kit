import { useState } from 'react';
import { Lock, Mail, Wallet } from 'lucide-react';
import { Alert, Button, Card, Checkbox, Input } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function FormInputsDemo() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [emailErr, setEmailErr] = useState('');
  const [passErr, setPassErr] = useState('');
  const [loginSuccess, setLoginSuccess] = useState(false);

  const [wallet, setWallet] = useState('');
  const [note, setNote] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextEmailErr = email.includes('@') ? '' : 'Vui lòng nhập email hợp lệ.';
    const nextPassErr = password.length >= 6 ? '' : 'Mật khẩu tối thiểu 6 ký tự.';
    setEmailErr(nextEmailErr);
    setPassErr(nextPassErr);
    setLoginSuccess(!nextEmailErr && !nextPassErr);
  }

  return (
    <div className="space-y-6">
      <Card>
        <h4 className="mb-4 flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
          <Lock className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
          Đăng nhập (Form Validation Demo)
        </h4>

        <form className="max-w-md space-y-4" onSubmit={handleSubmit} noValidate>
          <Input
            label="Email"
            type="email"
            placeholder="name@example.com"
            prefixIcon={<Mail className="h-4 w-4" />}
            hint="Dùng email đã đăng ký tài khoản."
            error={emailErr}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailErr) setEmailErr('');
              setLoginSuccess(false);
            }}
          />

          <Input
            label="Mật khẩu"
            type="password"
            placeholder="Tối thiểu 6 ký tự"
            prefixIcon={<Lock className="h-4 w-4" />}
            error={passErr}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (passErr) setPassErr('');
              setLoginSuccess(false);
            }}
          />

          <Checkbox
            checked={rememberMe}
            onChange={setRememberMe}
            label="Ghi nhớ đăng nhập"
          />

          <Button type="submit" variant="primary" className="w-full justify-center">
            Đăng nhập
          </Button>

          {loginSuccess && (
            <Alert
              type="success"
              size="sm"
              message="Đăng nhập thành công! Form hợp lệ."
            />
          )}
        </form>
      </Card>

      <Card className="space-y-5">
        <h4 className="flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
          <Wallet className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
          Các biến thể Input &amp; Button
        </h4>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Input
            label="Địa chỉ ví"
            placeholder="0x..."
            prefixIcon={<Wallet className="h-4 w-4" />}
            value={wallet}
            onChange={(e) => setWallet(e.target.value)}
          />
          <Input
            label="Trạng thái vô hiệu hóa"
            placeholder="Không thể chỉnh sửa"
            disabled
            defaultValue="BSC Mainnet (56)"
          />
        </div>

        <Input
          label="Ghi chú giao dịch"
          multiline
          rows={3}
          placeholder="Nhập nội dung ghi chú..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <div className="space-y-2">
          <span className="form-label">Button Variants</span>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="cancel">Cancel</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="danger-light">Danger Light</Button>
            <Button variant="primary" loading>Loading</Button>
          </div>
        </div>

        <div className="space-y-2">
          <span className="form-label">Button Sizes</span>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" size="md">Medium</Button>
            <Button variant="primary" size="lg">Large</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

export const formInputsDemoEntry: ComponentDemoEntry = {
  fileName: 'FormInputsDemo.tsx',
  Demo: FormInputsDemo,
  code: `import { useState } from 'react';
import { Lock, Mail } from 'lucide-react';
import { Alert, Button, Checkbox, Input } from '@/shared/components';

export function FormInputsDemo() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [success, setSuccess] = useState(false);

  return (
    <form
      className="max-w-md space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        setSuccess(email.includes('@') && password.length >= 6);
      }}
    >
      <Input label="Email" type="email" prefixIcon={<Mail className="h-4 w-4" />} value={email} onChange={(e) => setEmail(e.target.value)} />
      <Input label="Mật khẩu" type="password" prefixIcon={<Lock className="h-4 w-4" />} value={password} onChange={(e) => setPassword(e.target.value)} />
      <Checkbox checked={rememberMe} onChange={setRememberMe} label="Ghi nhớ đăng nhập" />
      <Button type="submit" variant="primary" className="w-full justify-center">Đăng nhập</Button>
      {success && <Alert type="success" size="sm" message="Đăng nhập thành công!" />}
    </form>
  );
}`,
};
