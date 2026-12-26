import { useState } from 'react';
import { Check, Lock, Mail, Settings, Trash2, User, Wallet } from 'lucide-react';
import { useToast } from '@/core/contexts/toast.context';
import {
  Alert,
  Button,
  Card,
  Checkbox,
  DatePicker,
  Input,
  TabGroup,
} from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function FormInputsDemo() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [emailErr, setEmailErr] = useState('');
  const [passErr, setPassErr] = useState('');
  const [loginSuccess, setLoginSuccess] = useState(false);

  const [wallet, setWallet] = useState('0x7a52...2222');
  const [note, setNote] = useState('');

  const [profileTab, setProfileTab] = useState('general');
  const [displayName, setDisplayName] = useState('Alex Nguyen');
  const [birthDate, setBirthDate] = useState<Date | null>(new Date(1998, 4, 20));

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
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Đăng nhập (Form Validation Demo)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Minh họa prefixIcon, hint, password toggle, validation error và Alert phản hồi.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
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

        <Card className="space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Combined Profile Form
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Kết hợp TabGroup, Input và DatePicker trong cùng một biểu mẫu hoàn chỉnh.
            </p>
          </div>

          <TabGroup
            size="sm"
            options={[
              { value: 'general', label: 'Thông tin chung' },
              { value: 'security', label: 'Bảo mật' },
            ]}
            value={profileTab}
            onChange={setProfileTab}
          />

          {profileTab === 'general' ? (
            <div className="space-y-4">
              <Input
                label="Tên hiển thị"
                prefixIcon={<User className="h-4 w-4" />}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
              <DatePicker
                label="Ngày sinh"
                value={birthDate}
                onChange={setBirthDate}
              />
            </div>
          ) : (
            <Input
              label="Email khôi phục"
              type="email"
              prefixIcon={<Mail className="h-4 w-4" />}
              defaultValue="security@example.com"
              readOnly
              hint="Trường chỉ đọc (readOnly=true)."
            />
          )}

          <div className="flex justify-end gap-2 pt-1">
            <Button variant="outline" size="sm" onClick={() => setDisplayName('Alex Nguyen')}>
              Đặt lại
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => showToast(`Đã lưu hồ sơ: ${displayName}`, 'success')}
            >
              Lưu thay đổi
            </Button>
          </div>
        </Card>
      </div>

      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Các biến thể Input &amp; Button
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Bao gồm suffixIcon, readOnly, disabled, multiline có error, và Button icon / icon-sm / disabled.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Input
            label="Địa chỉ ví (suffixIcon)"
            placeholder="0x..."
            prefixIcon={<Wallet className="h-4 w-4" />}
            suffixIcon={<Check className="h-4 w-4 text-emerald-500" />}
            value={wallet}
            onChange={(e) => setWallet(e.target.value)}
          />
          <Input
            label="Chỉ đọc (readOnly)"
            readOnly
            defaultValue="Chain ID: 56 (BSC)"
          />
          <Input
            label="Trạng thái vô hiệu hóa"
            disabled
            defaultValue="BSC Mainnet (56)"
          />
        </div>

        <Input
          label="Ghi chú giao dịch (multiline + error)"
          multiline
          rows={3}
          placeholder="Nhập ít nhất 10 ký tự..."
          value={note}
          error={note.length > 0 && note.length < 10 ? 'Vui lòng nhập tối thiểu 10 ký tự.' : undefined}
          onChange={(e) => setNote(e.target.value)}
        />

        <div className="space-y-2">
          <span className="form-label">Button Variants &amp; States</span>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="cancel">Cancel</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="success">Success</Button>
            <Button variant="info">Info</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="danger-light">Danger Light</Button>
            <Button variant="primary" loading>Loading</Button>
            <Button variant="primary" disabled>Disabled</Button>
          </div>
        </div>

        <div className="space-y-2">
          <span className="form-label">Button Sizes &amp; Icon Buttons</span>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" size="md">Medium</Button>
            <Button variant="primary" size="lg">Large</Button>
            <Button variant="outline" size="icon" aria-label="Cài đặt">
              <Settings className="h-4 w-4" strokeWidth={2} />
            </Button>
            <Button variant="danger-light" size="icon-sm" aria-label="Xóa">
              <Trash2 className="h-3.5 w-3.5" strokeWidth={2} />
            </Button>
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
import { Check, Lock, Mail, Wallet } from 'lucide-react';
import { Button, Input } from '@/shared/components';

export function FormInputsDemo() {
  const [email, setEmail] = useState('');

  return (
    <div className="max-w-md space-y-4">
      <Input label="Email" type="email" prefixIcon={<Mail className="h-4 w-4" />} value={email} onChange={(e) => setEmail(e.target.value)} />
      <Input label="Mật khẩu" type="password" prefixIcon={<Lock className="h-4 w-4" />} />
      <Input label="Ví" prefixIcon={<Wallet className="h-4 w-4" />} suffixIcon={<Check className="h-4 w-4 text-emerald-500" />} readOnly defaultValue="0x7a52...2222" />
      <Button variant="primary">Lưu thay đổi</Button>
    </div>
  );
}`,
};
