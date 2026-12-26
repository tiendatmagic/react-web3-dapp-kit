import { useEffect, useRef, useState } from 'react';
import { Lock, Mail, RefreshCw, ShieldCheck, Wallet } from 'lucide-react';
import {
  Alert,
  Autocomplete,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  ChipInput,
  DatePicker,
  DateTimeRange,
  FileUpload,
  Input,
  InputOtp,
  Radio,
  SearchInput,
  Select,
  Slider,
  Switch,
  TimePickerField,
  type AutocompleteOption,
  type DateRangeValue,
  type SliderRangeValue,
  type UploadFileItem,
} from '@/shared/components';
import type { ComponentDemoEntry } from './types';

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

function ButtonGroupDemo() {
  const [timeframe, setTimeframe] = useState('30d');
  const [filters, setFilters] = useState<string[]>(['swap', 'stake']);
  const [variantVal, setVariantVal] = useState('opt1');
  const [viewMode, setViewMode] = useState('list');

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-5">
        <div className="space-y-2">
          <span className="form-label">Single Select (Outline)</span>
          <ButtonGroup
            options={[
              { label: '7D', value: '7d' },
              { label: '30D', value: '30d' },
              { label: '90D', value: '90d' },
              { label: '1Y', value: '1y' },
            ]}
            value={timeframe}
            onChange={(val) => setTimeframe(String(Array.isArray(val) ? val[0] : val))}
          />
          <p className="font-mono text-xs text-slate-400">timeframe = &quot;{timeframe}&quot;</p>
        </div>

        <div className="space-y-2">
          <span className="form-label">Multiple Select (Secondary)</span>
          <ButtonGroup
            multiple
            variant="secondary"
            options={[
              { label: 'Swap', value: 'swap' },
              { label: 'Stake', value: 'stake' },
              { label: 'Bridge', value: 'bridge' },
            ]}
            value={filters}
            onChange={(val) => setFilters(Array.isArray(val) ? val.map(String) : [String(val)])}
          />
          <p className="font-mono text-xs text-slate-400">
            filters = [{filters.map((f) => `"${f}"`).join(', ')}]
          </p>
        </div>
      </Card>

      <Card className="space-y-5">
        <div className="space-y-2">
          <span className="form-label">Primary &amp; Sizes</span>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonGroup
              size="sm"
              variant="primary"
              options={[
                { label: 'S1', value: 'opt1' },
                { label: 'S2', value: 'opt2' },
              ]}
              value={variantVal}
              onChange={(val) => setVariantVal(String(Array.isArray(val) ? val[0] : val))}
            />
            <ButtonGroup
              size="lg"
              variant="outline"
              options={[
                { label: 'Tab A', value: 'opt1' },
                { label: 'Tab B', value: 'opt2' },
              ]}
              value={variantVal}
              onChange={(val) => setVariantVal(String(Array.isArray(val) ? val[0] : val))}
            />
          </div>
        </div>

        <div className="space-y-2">
          <span className="form-label">Vertical Orientation</span>
          <div className="max-w-xs">
            <ButtonGroup
              orientation="vertical"
              fullWidth
              options={[
                { label: 'Danh sách', value: 'list' },
                { label: 'Lưới thẻ', value: 'grid' },
                { label: 'Bảng dữ liệu', value: 'table' },
              ]}
              value={viewMode}
              onChange={(val) => setViewMode(String(Array.isArray(val) ? val[0] : val))}
            />
          </div>
        </div>
      </Card>
    </div>
  );
}

function SelectDemo() {
  const [single, setSingle] = useState('bsc');
  const [multi, setMulti] = useState<string[]>(['usdt', 'bnb']);
  return (
    <Card className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Select
          label="Single Select (Search)"
          options={[
            { label: 'BSC Mainnet (56)', value: 'bsc' },
            { label: 'Ethereum (1)', value: 'eth' },
            { label: 'Arbitrum One (42161)', value: 'arb' },
            { label: 'Avalanche C-Chain (43114)', value: 'avax' },
          ]}
          value={single}
          onChange={(val) => setSingle(String(val))}
          showSearch
        />
        <Select
          label="Multi Select"
          multiple
          options={[
            { label: 'USDT', value: 'usdt' },
            { label: 'USDC', value: 'usdc' },
            { label: 'BNB', value: 'bnb' },
            { label: 'WETH', value: 'weth' },
          ]}
          value={multi}
          onChange={(val) => setMulti(Array.isArray(val) ? val.map(String) : [])}
        />
        <Select
          label="Disabled"
          disabled
          options={[{ label: 'Locked Network', value: 'locked' }]}
          value="locked"
          onChange={() => {}}
        />
      </div>
      <div className="space-y-0.5 rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        <div>single = &quot;{single}&quot;</div>
        <div>multi = [{multi.map((v) => `"${v}"`).join(', ')}]</div>
      </div>
    </Card>
  );
}

function SearchInputDemo() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="form-label">Search Sizes &amp; Loading</span>
        <Switch checked={loading} onChange={setLoading} label="Loading spinner" type="inline" />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <SearchInput size="sm" value={query} onChange={setQuery} loading={loading} placeholder="Size sm..." />
        <SearchInput size="md" value={query} onChange={setQuery} loading={loading} placeholder="Size md (default)..." />
        <SearchInput size="lg" value={query} onChange={setQuery} loading={loading} placeholder="Size lg..." />
      </div>
      <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        query = &quot;{query || '(empty)'}&quot;
      </div>
    </Card>
  );
}

function AutocompleteDemo() {
  const [value, setValue] = useState('');
  const options: AutocompleteOption[] = [
    { value: 'bnb', label: 'BNB', subtitle: 'BNB Smart Chain', badge: 'BEP-20' },
    { value: 'eth', label: 'ETH', subtitle: 'Ethereum / Arbitrum', badge: 'ERC-20' },
    { value: 'avax', label: 'AVAX', subtitle: 'Avalanche C-Chain', badge: 'ARC-20' },
    { value: 'usdt', label: 'USDT', subtitle: 'Tether USD', badge: 'Stable' },
    { value: 'usdc', label: 'USDC', subtitle: 'USD Coin', badge: 'Stable' },
  ];
  return (
    <Card className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Autocomplete
          label="Token Lookup"
          placeholder="Nhập BNB, ETH, USDT..."
          options={options}
          value={value}
          onChange={setValue}
        />
        <Autocomplete
          label="Disabled"
          disabled
          placeholder="Không khả dụng"
          options={options}
          value="BNB"
          onChange={() => {}}
        />
      </div>
      <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        selected = &quot;{value || '(none)'}&quot;
      </div>
    </Card>
  );
}

function ChipInputDemo() {
  const [chips, setChips] = useState<string[]>(['BNB Smart Chain', 'Arbitrum One']);
  return (
    <Card className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ChipInput
          label="Allowed Networks (Max 4)"
          value={chips}
          onChange={setChips}
          maxTags={4}
          suggestions={[
            { value: 'Ethereum', label: 'Ethereum', subtitle: 'Chain ID: 1', badge: 'Mainnet' },
            { value: 'Avalanche', label: 'Avalanche', subtitle: 'Chain ID: 43114', badge: 'Mainnet' },
            { value: 'BSC Testnet', label: 'BSC Testnet', subtitle: 'Chain ID: 97', badge: 'Testnet' },
          ]}
        />
        <ChipInput
          label="Disabled"
          disabled
          value={['BSC Mainnet', 'Ethereum']}
          onChange={() => {}}
        />
      </div>
      <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        count = {chips.length} / 4 | chips = [{chips.map((c) => `"${c}"`).join(', ')}]
      </div>
    </Card>
  );
}

function InputOtpDemo() {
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
      <h4 className="flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
        <Lock className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
        Xác thực OTP &amp; Mã PIN
      </h4>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border border-slate-200/60 bg-slate-100/50 p-4 dark:border-slate-800/60 dark:bg-slate-900/40">
          <div>
            <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">
              1. OTP 6 chữ số (Standard)
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Tự nhảy ô, hỗ trợ paste &amp; hiệu ứng sóng khi nhập đủ mã.
            </span>
          </div>
          <InputOtp
            length={6}
            groupSize={3}
            showSeparator
            value={standard}
            onChange={setStandard}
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
              2. Mã PIN bảo mật (Masked)
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Ẩn ký tự bằng dấu chấm, kích cỡ lớn `lg`.
            </span>
          </div>
          <InputOtp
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
              3. Chữ &amp; số viết hoa (Alphanumeric)
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Tự động chuyển sang in hoa, kích cỡ nhỏ `sm`.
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
          <span className="block font-mono text-xs text-slate-500">
            code: <strong className="text-primary">{alpha || '(empty)'}</strong>
          </span>
        </div>

        <div className="space-y-4 rounded-xl border border-slate-200/60 bg-slate-100/50 p-4 dark:border-slate-800/60 dark:bg-slate-900/40">
          <div>
            <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">
              4. Trạng thái lỗi (Shake) &amp; Disabled
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Rung lắc khi sai mã hoặc nhập ký tự không hợp lệ.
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
        </div>
      </div>
    </Card>
  );
}

function CheckboxDemo() {
  const [items, setItems] = useState([true, false, true]);
  const allChecked = items.every(Boolean);
  const someChecked = items.some(Boolean) && !allChecked;

  return (
    <Card className="space-y-4">
      <div className="border-b border-slate-100 pb-3 dark:border-slate-800/60">
        <Checkbox
          checked={allChecked}
          indeterminate={someChecked}
          onChange={(next) => setItems([next, next, next])}
          label="Chọn tất cả quyền ví"
        />
      </div>
      <div className="space-y-2.5 pl-6">
        {['Đọc số dư token', 'Phê duyệt chi tiêu (Approve)', 'Ký tin nhắn xác thực'].map((label, idx) => (
          <Checkbox
            key={label}
            checked={items[idx]}
            onChange={(next) =>
              setItems((prev) => prev.map((v, i) => (i === idx ? next : v)))
            }
            label={label}
            compact
          />
        ))}
      </div>
      <div className="pt-2">
        <Checkbox checked={false} disabled onChange={() => {}} label="Quyền bị khóa (Disabled)" />
      </div>
    </Card>
  );
}

function RadioDemo() {
  const [speed, setSpeed] = useState<'standard' | 'fast' | 'instant'>('fast');
  return (
    <Card className="space-y-4">
      <span className="form-label">Tốc độ xử lý giao dịch (Gas Speed)</span>
      <div className="flex flex-wrap gap-5">
        <Radio name="gas" value="standard" checked={speed === 'standard'} onChange={() => setSpeed('standard')} label="Standard (~15s)" />
        <Radio name="gas" value="fast" checked={speed === 'fast'} onChange={() => setSpeed('fast')} label="Fast (~5s)" />
        <Radio name="gas" value="instant" checked={speed === 'instant'} onChange={() => setSpeed('instant')} label="Instant (~2s)" />
        <Radio name="gas" value="locked" checked={false} disabled onChange={() => {}} label="Disabled" />
      </div>
      <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        selected = &quot;{speed}&quot;
      </div>
    </Card>
  );
}

function SwitchDemo() {
  const [autoSwitch, setAutoSwitch] = useState(true);
  const [txAlerts, setTxAlerts] = useState(true);
  const [compact, setCompact] = useState(false);

  return (
    <Card className="max-w-lg space-y-4">
      <Switch
        checked={autoSwitch}
        onChange={setAutoSwitch}
        type="full"
        label="Tự động chuyển mạng"
        description="Gợi ý chuyển sang đúng chain trước khi gửi giao dịch."
      />
      <Switch
        checked={txAlerts}
        onChange={setTxAlerts}
        type="full"
        label="Thông báo giao dịch"
        description="Hiển thị toast ngay khi nhận txHash và xác nhận on-chain."
      />
      <div className="flex flex-wrap items-center gap-6 border-t border-slate-100 pt-3 dark:border-slate-800/60">
        <Switch checked={compact} onChange={setCompact} type="inline" label="Inline Switch" />
        <Switch checked={false} disabled onChange={() => {}} type="inline" label="Disabled" />
      </div>
    </Card>
  );
}

function SliderDemo() {
  const [slippage, setSlippage] = useState(45);
  const [range, setRange] = useState<SliderRangeValue>([20, 75]);
  return (
    <Card className="max-w-lg space-y-6">
      <Slider
        label="Độ trượt giá (Slippage)"
        value={slippage}
        onChange={(v) => setSlippage(Number(v))}
        showValueLabel
        marks
        presets={[10, 25, 50, 75, 100]}
        formatValue={(v) => `${v}%`}
      />
      <Slider
        label="Khoảng giá thanh khoản (Range)"
        range
        minGap={10}
        value={range}
        onChange={(v) => setRange(v)}
        showValueLabel
      />
      <Slider
        label="Disabled"
        disabled
        value={35}
        onChange={() => {}}
        showValueLabel
      />
    </Card>
  );
}

function DatePickerDemo() {
  const [date, setDate] = useState<Date | null>(new Date());
  const [dateTime, setDateTime] = useState<Date | null>(new Date());
  const [limited, setLimited] = useState<Date | null>(null);
  return (
    <Card className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <DatePicker label="Chọn ngày mặc định" value={date} onChange={setDate} />
        <DatePicker label="Ngày &amp; giờ" value={dateTime} onChange={setDateTime} enableTime />
        <DatePicker
          label="Giới hạn (10–20/07/2026)"
          value={limited}
          onChange={setLimited}
          minDate={new Date(2026, 6, 10)}
          maxDate={new Date(2026, 6, 20)}
        />
      </div>
      <div className="space-y-0.5 rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        <div>date = {date ? date.toLocaleDateString('vi-VN') : '(empty)'}</div>
        <div>dateTime = {dateTime ? dateTime.toISOString() : '(empty)'}</div>
        <div>limited = {limited ? limited.toLocaleDateString('vi-VN') : '(empty)'}</div>
      </div>
    </Card>
  );
}

function DateTimeRangeDemo() {
  const [showPresets, setShowPresets] = useState(true);
  const [defaultRange, setDefaultRange] = useState<DateRangeValue>({ startDate: null, endDate: null });
  const [timeRange, setTimeRange] = useState<DateRangeValue>({ startDate: null, endDate: null });
  const [limitRange, setLimitRange] = useState<DateRangeValue>({ startDate: null, endDate: null });

  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="form-label">Khoảng thời gian (Date Time Range)</span>
        <Switch checked={showPresets} onChange={setShowPresets} type="inline" label="Hiện presets nhanh" />
      </div>
      <div className="space-y-4">
        <DateTimeRange
          label="Khoảng ngày mặc định"
          value={defaultRange}
          onChange={setDefaultRange}
          showPresets={showPresets}
        />
        <DateTimeRange
          label="Khoảng ngày kèm giờ chi tiết"
          value={timeRange}
          onChange={setTimeRange}
          showTime
          showPresets={showPresets}
        />
        <DateTimeRange
          label="Khoảng giới hạn (Min: 2026-07-10, Max: 2026-07-20)"
          value={limitRange}
          onChange={setLimitRange}
          minDate={new Date(2026, 6, 10)}
          maxDate={new Date(2026, 6, 20)}
          showPresets={showPresets}
        />
      </div>
      <div className="space-y-0.5 rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        <div>
          default = {defaultRange.startDate ? defaultRange.startDate.toLocaleDateString('vi-VN') : '-'} →{' '}
          {defaultRange.endDate ? defaultRange.endDate.toLocaleDateString('vi-VN') : '-'}
        </div>
        <div>
          withTime = {timeRange.startDate ? timeRange.startDate.toLocaleString('vi-VN') : '-'} →{' '}
          {timeRange.endDate ? timeRange.endDate.toLocaleString('vi-VN') : '-'}
        </div>
      </div>
    </Card>
  );
}

function TimePickerDemo() {
  const [time1, setTime1] = useState('09:30');
  const [time2, setTime2] = useState('14:15');
  return (
    <Card className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <TimePickerField label="Mỗi phút (step 1)" value={time1} onChange={setTime1} minuteStep={1} />
        <TimePickerField label="Mỗi 15 phút (step 15)" value={time2} onChange={setTime2} minuteStep={15} />
        <TimePickerField label="Disabled" value="18:00" onChange={() => {}} disabled />
      </div>
      <div className="rounded-lg bg-slate-100 px-3 py-2.5 font-mono text-xs text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
        time1 = &quot;{time1}&quot; | time2 = &quot;{time2}&quot;
      </div>
    </Card>
  );
}

function FileUploadDemo() {
  const [dropFiles, setDropFiles] = useState<UploadFileItem[]>([]);
  const [barFiles, setBarFiles] = useState<UploadFileItem[]>([]);
  return (
    <div className="space-y-6">
      <Card className="space-y-3">
        <h4 className="flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
          Dropzone (Tối đa 3 tệp, 5MB/tệp)
        </h4>
        <FileUpload
          value={dropFiles}
          onChange={setDropFiles}
          accept="image/*,.pdf"
          maxFiles={3}
          maxSizeMB={5}
        />
      </Card>

      <Card className="space-y-3">
        <span className="form-label">Horizontal Variant</span>
        <FileUpload
          variant="horizontal"
          value={barFiles}
          onChange={setBarFiles}
          accept="image/*,.json"
          maxFiles={2}
          maxSizeMB={2}
        />
      </Card>
    </div>
  );
}

export const FORM_DEMOS: Record<string, ComponentDemoEntry> = {
  'form-inputs': {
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
  },
  'button-group': {
    fileName: 'ButtonGroupDemo.tsx',
    Demo: ButtonGroupDemo,
    code: `import { useState } from 'react';
import { ButtonGroup } from '@/shared/components';

export function ButtonGroupDemo() {
  const [timeframe, setTimeframe] = useState('30d');

  return (
    <ButtonGroup
      options={[
        { label: '7D', value: '7d' },
        { label: '30D', value: '30d' },
        { label: '90D', value: '90d' },
      ]}
      value={timeframe}
      onChange={(val) => setTimeframe(String(Array.isArray(val) ? val[0] : val))}
    />
  );
}`,
  },
  select: {
    fileName: 'SelectDemo.tsx',
    Demo: SelectDemo,
    code: `import { useState } from 'react';
import { Select } from '@/shared/components';

export function SelectDemo() {
  const [chain, setChain] = useState('bsc');

  return (
    <Select
      label="Network"
      showSearch
      options={[
        { label: 'BSC Mainnet (56)', value: 'bsc' },
        { label: 'Ethereum (1)', value: 'eth' },
        { label: 'Arbitrum One (42161)', value: 'arb' },
      ]}
      value={chain}
      onChange={(val) => setChain(String(val))}
    />
  );
}`,
  },
  'search-input': {
    fileName: 'SearchInputDemo.tsx',
    Demo: SearchInputDemo,
    code: `import { useState } from 'react';
import { SearchInput } from '@/shared/components';

export function SearchInputDemo() {
  const [query, setQuery] = useState('');

  return (
    <SearchInput
      value={query}
      onChange={setQuery}
      placeholder="Search token or address..."
    />
  );
}`,
  },
  autocomplete: {
    fileName: 'AutocompleteDemo.tsx',
    Demo: AutocompleteDemo,
    code: `import { useState } from 'react';
import { Autocomplete } from '@/shared/components';

export function AutocompleteDemo() {
  const [value, setValue] = useState('');

  return (
    <Autocomplete
      label="Token Lookup"
      value={value}
      onChange={setValue}
      options={[
        { value: 'bnb', label: 'BNB', subtitle: 'BNB Smart Chain', badge: 'BEP-20' },
        { value: 'eth', label: 'ETH', subtitle: 'Ethereum', badge: 'ERC-20' },
      ]}
    />
  );
}`,
  },
  'chip-input': {
    fileName: 'ChipInputDemo.tsx',
    Demo: ChipInputDemo,
    code: `import { useState } from 'react';
import { ChipInput } from '@/shared/components';

export function ChipInputDemo() {
  const [chips, setChips] = useState(['BNB Smart Chain', 'Arbitrum One']);

  return (
    <ChipInput
      label="Allowed Networks"
      value={chips}
      onChange={setChips}
      maxTags={4}
      suggestions={['Ethereum', 'Avalanche', 'BSC Testnet']}
    />
  );
}`,
  },
  'input-otp': {
    fileName: 'InputOtpDemo.tsx',
    Demo: InputOtpDemo,
    code: `import { useState } from 'react';
import { InputOtp } from '@/shared/components';

export function InputOtpDemo() {
  const [otp, setOtp] = useState('123');

  return (
    <InputOtp
      length={6}
      groupSize={3}
      showSeparator
      value={otp}
      onChange={setOtp}
    />
  );
}`,
  },
  checkbox: {
    fileName: 'CheckboxDemo.tsx',
    Demo: CheckboxDemo,
    code: `import { useState } from 'react';
import { Checkbox } from '@/shared/components';

export function CheckboxDemo() {
  const [checked, setChecked] = useState(true);

  return <Checkbox checked={checked} onChange={setChecked} label="Accept Terms" />;
}`,
  },
  radio: {
    fileName: 'RadioDemo.tsx',
    Demo: RadioDemo,
    code: `import { useState } from 'react';
import { Radio } from '@/shared/components';

export function RadioDemo() {
  const [speed, setSpeed] = useState('fast');

  return (
    <div className="flex gap-4">
      <Radio name="gas" value="standard" checked={speed === 'standard'} onChange={() => setSpeed('standard')} label="Standard" />
      <Radio name="gas" value="fast" checked={speed === 'fast'} onChange={() => setSpeed('fast')} label="Fast" />
    </div>
  );
}`,
  },
  switch: {
    fileName: 'SwitchDemo.tsx',
    Demo: SwitchDemo,
    code: `import { useState } from 'react';
import { Switch } from '@/shared/components';

export function SwitchDemo() {
  const [enabled, setEnabled] = useState(true);

  return (
    <Switch
      checked={enabled}
      onChange={setEnabled}
      type="full"
      label="Auto Switch Network"
      description="Prompt before sending a transaction on the wrong chain."
    />
  );
}`,
  },
  slider: {
    fileName: 'SliderDemo.tsx',
    Demo: SliderDemo,
    code: `import { useState } from 'react';
import { Slider } from '@/shared/components';

export function SliderDemo() {
  const [value, setValue] = useState(45);

  return (
    <Slider
      label="Slippage"
      value={value}
      onChange={(v) => setValue(Number(v))}
      showValueLabel
      marks
      presets={[10, 25, 50, 75, 100]}
      formatValue={(v) => \`\${v}%\`}
    />
  );
}`,
  },
  'date-picker': {
    fileName: 'DatePickerDemo.tsx',
    Demo: DatePickerDemo,
    code: `import { useState } from 'react';
import { DatePicker } from '@/shared/components';

export function DatePickerDemo() {
  const [date, setDate] = useState<Date | null>(new Date());

  return <DatePicker label="Settlement Date" value={date} onChange={setDate} enableTime />;
}`,
  },
  'date-time-range': {
    fileName: 'DateTimeRangeDemo.tsx',
    Demo: DateTimeRangeDemo,
    code: `import { useState } from 'react';
import { DateTimeRange, type DateRangeValue } from '@/shared/components';

export function DateTimeRangeDemo() {
  const [range, setRange] = useState<DateRangeValue>({ startDate: null, endDate: null });

  return <DateTimeRange label="Report Window" value={range} onChange={setRange} showPresets />;
}`,
  },
  'time-picker': {
    fileName: 'TimePickerDemo.tsx',
    Demo: TimePickerDemo,
    code: `import { useState } from 'react';
import { TimePickerField } from '@/shared/components';

export function TimePickerDemo() {
  const [time, setTime] = useState('09:30');

  return <TimePickerField label="Daily Snapshot" value={time} onChange={setTime} minuteStep={15} />;
}`,
  },
  'file-upload': {
    fileName: 'FileUploadDemo.tsx',
    Demo: FileUploadDemo,
    code: `import { useState } from 'react';
import { FileUpload, type UploadFileItem } from '@/shared/components';

export function FileUploadDemo() {
  const [files, setFiles] = useState<UploadFileItem[]>([]);

  return (
    <FileUpload
      value={files}
      onChange={setFiles}
      accept="image/*,.pdf"
      maxFiles={3}
      maxSizeMB={5}
    />
  );
}`,
  },
};
