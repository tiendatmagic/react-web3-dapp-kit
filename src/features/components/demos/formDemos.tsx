import { useState } from 'react';
import {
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
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [note, setNote] = useState('');
  return (
    <Card className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Input label="Wallet Label" placeholder="Main Treasury" value={name} onChange={(e) => setName(e.target.value)} />
        <Input label="Password" type="password" placeholder="Enter passphrase" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <Input label="Transaction Note" multiline rows={3} placeholder="Optional memo..." value={note} onChange={(e) => setNote(e.target.value)} />
      <div className="flex flex-wrap gap-2.5">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="primary" loading>Loading</Button>
      </div>
    </Card>
  );
}

function ButtonGroupDemo() {
  const [timeframe, setTimeframe] = useState('30d');
  return (
    <Card className="flex flex-wrap items-center gap-4">
      <ButtonGroup
        options={[
          { label: '7D', value: '7d' },
          { label: '30D', value: '30d' },
          { label: '90D', value: '90d' },
        ]}
        value={timeframe}
        onChange={(val) => setTimeframe(String(Array.isArray(val) ? val[0] : val))}
      />
      <span className="font-mono text-xs text-slate-500">Selected: {timeframe}</span>
    </Card>
  );
}

function SelectDemo() {
  const [single, setSingle] = useState('bsc');
  const [multi, setMulti] = useState<string[]>(['usdt', 'bnb']);
  return (
    <Card className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Select
        label="Single Select"
        options={[
          { label: 'BSC Mainnet (56)', value: 'bsc' },
          { label: 'Ethereum (1)', value: 'eth' },
          { label: 'Arbitrum One (42161)', value: 'arb' },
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
    </Card>
  );
}

function SearchInputDemo() {
  const [query, setQuery] = useState('');
  return (
    <Card className="max-w-md space-y-3">
      <SearchInput value={query} onChange={setQuery} placeholder="Search token or address..." />
      <p className="font-mono text-xs text-slate-500">Query: {query || '(empty)'}</p>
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
  ];
  return (
    <Card className="max-w-md space-y-3">
      <Autocomplete
        label="Token Lookup"
        placeholder="Type BNB, ETH..."
        options={options}
        value={value}
        onChange={setValue}
      />
      <p className="font-mono text-xs text-slate-500">Value: {value || '(none)'}</p>
    </Card>
  );
}

function ChipInputDemo() {
  const [chips, setChips] = useState<string[]>(['BNB Smart Chain', 'Arbitrum One']);
  return (
    <Card className="max-w-lg space-y-3">
      <ChipInput
        label="Allowed Networks"
        value={chips}
        onChange={setChips}
        suggestions={['Ethereum', 'Avalanche', 'BSC Testnet']}
      />
      <p className="font-mono text-xs text-slate-500">Count: {chips.length}</p>
    </Card>
  );
}

function InputOtpDemo() {
  const [otp, setOtp] = useState('123');
  const [invalid, setInvalid] = useState(false);
  return (
    <Card className="max-w-md space-y-4">
      <InputOtp length={6} value={otp} onChange={(val) => { setInvalid(false); setOtp(val); }} invalid={invalid} groupSize={3} showSeparator />
      <p className="font-mono text-xs text-slate-500">OTP: {otp || '(empty)'}</p>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => setOtp('123456')}>
          Fill Wave
        </Button>
        <Button size="sm" variant="danger" onClick={() => setInvalid((prev) => !prev)}>
          Toggle Invalid Shake
        </Button>
        <Button size="sm" variant="ghost" onClick={() => { setInvalid(false); setOtp(''); }}>
          Clear
        </Button>
      </div>
    </Card>
  );
}

function CheckboxDemo() {
  const [checked, setChecked] = useState(true);
  const [indeterminate, setIndeterminate] = useState(true);
  return (
    <Card className="space-y-3">
      <Checkbox checked={checked} onChange={setChecked} label="Accept Terms of Service" />
      <Checkbox
        checked={false}
        indeterminate={indeterminate}
        onChange={() => setIndeterminate((p) => !p)}
        label="Indeterminate Selection"
      />
      <Checkbox checked={false} disabled onChange={() => {}} label="Disabled Option" />
    </Card>
  );
}

function RadioDemo() {
  const [speed, setSpeed] = useState<'standard' | 'fast' | 'instant'>('fast');
  return (
    <Card className="flex flex-wrap gap-4">
      <Radio name="gas" value="standard" checked={speed === 'standard'} onChange={() => setSpeed('standard')} label="Standard" />
      <Radio name="gas" value="fast" checked={speed === 'fast'} onChange={() => setSpeed('fast')} label="Fast" />
      <Radio name="gas" value="instant" checked={speed === 'instant'} onChange={() => setSpeed('instant')} label="Instant" />
    </Card>
  );
}

function SwitchDemo() {
  const [enabled, setEnabled] = useState(true);
  const [inlineOn, setInlineOn] = useState(false);
  return (
    <Card className="max-w-md space-y-4">
      <Switch checked={enabled} onChange={setEnabled} label="Auto Switch Network" type="full" />
      <Switch checked={inlineOn} onChange={setInlineOn} label="Compact Mode" type="inline" />
    </Card>
  );
}

function SliderDemo() {
  const [single, setSingle] = useState(45);
  const [range, setRange] = useState<SliderRangeValue>([20, 75]);
  return (
    <Card className="max-w-md space-y-6">
      <Slider label="Slippage" value={single} onChange={(v) => setSingle(Number(v))} showValueLabel formatValue={(v) => `${v}%`} />
      <Slider label="Price Range" range value={range} onChange={(v) => setRange(v)} showValueLabel />
    </Card>
  );
}

function DatePickerDemo() {
  const [date, setDate] = useState<Date | null>(new Date());
  return (
    <Card className="max-w-sm space-y-3">
      <DatePicker label="Settlement Date" value={date} onChange={setDate} enableTime />
      <p className="font-mono text-xs text-slate-500">{date ? date.toISOString() : 'null'}</p>
    </Card>
  );
}

function DateTimeRangeDemo() {
  const [range, setRange] = useState<DateRangeValue>({ startDate: null, endDate: null });
  return (
    <Card className="max-w-md space-y-3">
      <DateTimeRange label="Report Window" value={range} onChange={setRange} showPresets />
      <p className="font-mono text-xs text-slate-500">
        {range.startDate ? range.startDate.toLocaleDateString() : '-'} →{' '}
        {range.endDate ? range.endDate.toLocaleDateString() : '-'}
      </p>
    </Card>
  );
}

function TimePickerDemo() {
  const [time, setTime] = useState('09:30');
  return (
    <Card className="max-w-xs space-y-3">
      <TimePickerField label="Daily Snapshot" value={time} onChange={setTime} minuteStep={15} />
      <p className="font-mono text-xs text-slate-500">Time: {time}</p>
    </Card>
  );
}

function FileUploadDemo() {
  const [files, setFiles] = useState<UploadFileItem[]>([]);
  return (
    <Card className="max-w-lg">
      <FileUpload value={files} onChange={setFiles} accept="image/*,.pdf" maxFiles={3} maxSizeMB={5} />
    </Card>
  );
}

export const FORM_DEMOS: Record<string, ComponentDemoEntry> = {
  'form-inputs': {
    fileName: 'FormInputsDemo.tsx',
    Demo: FormInputsDemo,
    code: `import { useState } from 'react';
import { Button, Input } from '@/shared/components';

export function FormInputsDemo() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="space-y-4">
      <Input label="Wallet Label" value={name} onChange={(e) => setName(e.target.value)} />
      <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <div className="flex gap-2">
        <Button variant="primary">Primary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="danger">Danger</Button>
      </div>
    </div>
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

  return <InputOtp length={6} value={otp} onChange={setOtp} groupSize={3} showSeparator />;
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

  return <Switch checked={enabled} onChange={setEnabled} label="Auto Switch Network" type="full" />;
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
