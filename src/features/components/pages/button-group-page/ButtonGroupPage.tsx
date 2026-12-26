import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  Grid2x2,
  List,
  Minus,
  Plus,
  RefreshCw,
  RotateCcw,
  Send,
  Settings,
  Table2,
  Trash2,
  Zap,
} from 'lucide-react';
import { useToast } from '@/core/contexts/toast.context';
import {
  Button,
  ButtonGroup,
  Card,
  SplitButton,
  type DropdownMenuItem,
} from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function ButtonGroupDemo() {
  const { showToast } = useToast();
  const [timeframe, setTimeframe] = useState('30d');
  const [filters, setFilters] = useState<string[]>(['swap', 'stake']);
  const [sizeVal, setSizeVal] = useState('opt1');
  const [detachedVal, setDetachedVal] = useState('all');
  const [toolbarView, setToolbarView] = useState('grid');
  const [viewMode, setViewMode] = useState('list');
  const [disabledOptVal, setDisabledOptVal] = useState('active');

  const txMenuItems: DropdownMenuItem[] = [
    { id: 'instant', label: 'Gửi tức thì (Instant)', icon: <Zap className="h-4 w-4" /> },
    { id: 'schedule', label: 'Hẹn giờ thực thi', icon: <RefreshCw className="h-4 w-4" /> },
    { type: 'separator' },
    { id: 'simulate', label: 'Mô phỏng trước (Dry Run)', icon: <Check className="h-4 w-4" />, variant: 'success' },
  ];

  const exportMenuItems: DropdownMenuItem[] = [
    { id: 'csv', label: 'Xuất CSV', icon: <Download className="h-4 w-4" /> },
    { id: 'json', label: 'Xuất JSON', icon: <Download className="h-4 w-4" /> },
  ];

  const dangerMenuItems: DropdownMenuItem[] = [
    { id: 'revoke-one', label: 'Thu hồi spender hiện tại', icon: <Trash2 className="h-4 w-4" />, variant: 'danger' },
    { id: 'revoke-all', label: 'Thu hồi tất cả quyền', icon: <Trash2 className="h-4 w-4" />, variant: 'danger' },
  ];

  return (
    <div className="space-y-6">
      <Card className="space-y-6">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Tất cả biến thể Button (Button / .btn-*)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Hiển thị đầy đủ 9 kiểu nút (gồm success và info), 5 kích cỡ và các trạng thái loading, disabled, icon.
          </p>
        </div>

        <div className="space-y-2.5">
          <span className="form-label">Biến thể (Variants)</span>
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
            <Button variant="outline">
              <RefreshCw className="h-4 w-4" strokeWidth={2} />
              Reload
            </Button>
          </div>
        </div>

        <div className="space-y-2.5">
          <span className="form-label">Kích cỡ (Sizes)</span>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="primary" size="sm">Small (sm)</Button>
            <Button variant="primary" size="md">Medium (md)</Button>
            <Button variant="primary" size="lg">Large (lg)</Button>
            <Button variant="secondary" size="sm">Small (sm)</Button>
            <Button variant="secondary" size="md">Medium (md)</Button>
            <Button variant="secondary" size="lg">Large (lg)</Button>
          </div>
        </div>

        <div className="space-y-2.5">
          <span className="form-label">Trạng thái &amp; Icon</span>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="primary" loading>Đang xử lý</Button>
            <Button variant="primary" disabled>Vô hiệu hóa</Button>
            <Button variant="outline" disabled>Vô hiệu hóa</Button>
            <Button variant="primary">
              <Send className="h-4 w-4" strokeWidth={2} />
              Gửi giao dịch
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4" strokeWidth={2} />
              Xuất báo cáo
            </Button>
            <Button variant="secondary">
              Tiếp tục
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Button>
            <Button variant="outline" size="icon" aria-label="Cài đặt">
              <Settings className="h-4 w-4" strokeWidth={2} />
            </Button>
            <Button variant="danger-light" size="icon-sm" aria-label="Xóa">
              <Trash2 className="h-3.5 w-3.5" strokeWidth={2} />
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="space-y-5">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Nhóm nút liền kề (Horizontal Attached)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Bọc trực tiếp các thẻ &lt;Button&gt; sẵn có để tự động gộp viền và bo góc đầu/cuối.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ButtonGroup>
              <Button variant="outline" size="sm" aria-label="Trước" onClick={() => showToast('Trước', 'info')}>
                <ChevronLeft className="h-4 w-4" strokeWidth={2} />
              </Button>
              <Button variant="outline" size="sm" onClick={() => showToast('Đã làm mới dữ liệu', 'success')}>
                <RefreshCw className="h-3.5 w-3.5" strokeWidth={2} />
                Làm mới
              </Button>
              <Button variant="outline" size="sm" aria-label="Tiếp" onClick={() => showToast('Tiếp', 'info')}>
                <ChevronRight className="h-4 w-4" strokeWidth={2} />
              </Button>
            </ButtonGroup>

            <ButtonGroup>
              <Button variant="outline" size="sm" onClick={() => showToast('Mở tab Mua', 'info')}>Mua</Button>
              <Button variant="outline" size="sm" onClick={() => showToast('Mở tab Hoán đổi', 'info')}>Hoán đổi</Button>
              <Button variant="outline" size="sm" onClick={() => showToast('Mở tab Stake', 'info')}>Stake</Button>
            </ButtonGroup>
          </div>
        </Card>

        <Card className="space-y-5">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Toggle Button Group (Đơn &amp; Đa chọn)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Chuyển nhanh khung thời gian (single) hoặc bật/tắt nhiều bộ lọc kèm icon (multiple).
            </p>
          </div>

          <div className="space-y-2">
            <span className="form-label">Single Select (Outline · md)</span>
            <ButtonGroup
              size="md"
              variant="outline"
              options={[
                { label: '1D', value: '1d' },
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
            <span className="form-label">Multiple Select (Secondary + Icon)</span>
            <ButtonGroup
              multiple
              variant="secondary"
              options={[
                { label: 'Swap', value: 'swap', icon: <RefreshCw className="h-3.5 w-3.5" strokeWidth={2} /> },
                { label: 'Stake', value: 'stake', icon: <Zap className="h-3.5 w-3.5" strokeWidth={2} /> },
                { label: 'Bridge', value: 'bridge', icon: <Filter className="h-3.5 w-3.5" strokeWidth={2} /> },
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
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Bố cục dọc (orientation=&quot;vertical&quot;)
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Phù hợp cho thanh công cụ bên cạnh hoặc menu hành động nhỏ gọn.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <span className="form-label">Attached Actions (Vertical)</span>
              <ButtonGroup orientation="vertical">
                <Button variant="outline" size="sm" onClick={() => showToast('Phóng to (+10%)', 'info')}>
                  <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                  Phóng to
                </Button>
                <Button variant="outline" size="sm" onClick={() => showToast('Đặt lại (100%)', 'info')}>
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} />
                  Đặt lại
                </Button>
                <Button variant="outline" size="sm" onClick={() => showToast('Thu nhỏ (-10%)', 'info')}>
                  <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                  Thu nhỏ
                </Button>
              </ButtonGroup>
            </div>

            <div className="space-y-2">
              <span className="form-label">Toggle Vertical (fullWidth)</span>
              <ButtonGroup
                orientation="vertical"
                fullWidth
                options={[
                  { label: 'Danh sách', value: 'list', icon: <List className="h-4 w-4" strokeWidth={2} /> },
                  { label: 'Lưới thẻ', value: 'grid', icon: <Grid2x2 className="h-4 w-4" strokeWidth={2} /> },
                  { label: 'Bảng dữ liệu', value: 'table', icon: <Table2 className="h-4 w-4" strokeWidth={2} /> },
                ]}
                value={viewMode}
                onChange={(val) => setViewMode(String(Array.isArray(val) ? val[0] : val))}
              />
            </div>
          </div>
        </Card>

        <Card className="space-y-5">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Primary, Sizes, Detached &amp; Disabled
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Đủ 3 kích cỡ sm / md / lg, chế độ tách rời, nút chỉ icon và trạng thái vô hiệu hóa.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ButtonGroup
              size="sm"
              variant="primary"
              options={[
                { label: 'S1', value: 'opt1' },
                { label: 'S2', value: 'opt2' },
              ]}
              value={sizeVal}
              onChange={(val) => setSizeVal(String(Array.isArray(val) ? val[0] : val))}
            />
            <ButtonGroup
              attached={false}
              variant="primary"
              size="sm"
              options={[
                { label: 'Tất cả', value: 'all' },
                { label: 'Mainnet', value: 'mainnet' },
                { label: 'Testnet', value: 'testnet' },
              ]}
              value={detachedVal}
              onChange={(val) => setDetachedVal(String(Array.isArray(val) ? val[0] : val))}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ButtonGroup
              size="sm"
              variant="secondary"
              options={[
                { value: 'list', ariaLabel: 'Danh sách', icon: <List className="h-4 w-4" strokeWidth={2} /> },
                { value: 'grid', ariaLabel: 'Lưới', icon: <Grid2x2 className="h-4 w-4" strokeWidth={2} /> },
                { value: 'table', ariaLabel: 'Bảng', icon: <Table2 className="h-4 w-4" strokeWidth={2} /> },
              ]}
              value={toolbarView}
              onChange={(val) => setToolbarView(String(Array.isArray(val) ? val[0] : val))}
            />
            <ButtonGroup
              options={[
                { label: 'Hoạt động', value: 'active' },
                { label: 'Khóa', value: 'locked', disabled: true },
                { label: 'Nháp', value: 'draft' },
              ]}
              value={disabledOptVal}
              onChange={(val) => setDisabledOptVal(String(Array.isArray(val) ? val[0] : val))}
            />
          </div>
        </Card>
      </div>

      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Split Button (Nút chính + Dropdown phụ)
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Tái sử dụng Button kết hợp DropdownMenu (glass-popover) cho thao tác giao dịch Web3 &amp; xuất dữ liệu.
          </p>
        </div>

        <div className="space-y-2.5">
          <span className="form-label">Biến thể màu</span>
          <div className="flex flex-wrap items-center gap-3">
            <SplitButton
              label="Gửi giao dịch"
              variant="primary"
              icon={<Send className="h-4 w-4" strokeWidth={2} />}
              items={txMenuItems}
              onClick={() => showToast('Thực thi hành động chính: Gửi giao dịch', 'success')}
              onItemClick={(item) => showToast(`Chọn tùy chọn: ${item.label}`, 'info')}
            />
            <SplitButton
              label="Secondary"
              variant="secondary"
              icon={<RefreshCw className="h-4 w-4" strokeWidth={2} />}
              items={txMenuItems}
              onClick={() => showToast('Secondary action', 'info')}
              onItemClick={(item) => showToast(`Chọn tùy chọn: ${item.label}`, 'info')}
            />
            <SplitButton
              label="Xuất báo cáo"
              variant="outline"
              icon={<Download className="h-4 w-4" strokeWidth={2} />}
              items={exportMenuItems}
              onClick={() => showToast('Xuất báo cáo mặc định (CSV)', 'success')}
              onItemClick={(item) => showToast(`Đã chọn: ${item.label}`, 'info')}
            />
            <SplitButton
              label="Success"
              variant="success"
              icon={<Check className="h-4 w-4" strokeWidth={2.2} />}
              items={txMenuItems}
              onClick={() => showToast('Success action', 'success')}
            />
            <SplitButton
              label="Info"
              variant="info"
              items={exportMenuItems}
              onClick={() => showToast('Info action', 'info')}
            />
            <SplitButton
              label="Danger"
              variant="danger"
              icon={<Trash2 className="h-4 w-4" strokeWidth={2} />}
              items={dangerMenuItems}
              onClick={() => showToast('Xác nhận xóa', 'warning')}
              onItemClick={(item) => showToast(`Chọn: ${item.label}`, 'warning')}
            />
          </div>
        </div>

        <div className="space-y-2.5">
          <span className="form-label">Kích cỡ</span>
          <div className="flex flex-wrap items-center gap-3">
            <SplitButton
              size="sm"
              label="Small (sm)"
              variant="primary"
              icon={<Send className="h-3.5 w-3.5" strokeWidth={2} />}
              items={txMenuItems}
              onClick={() => showToast('Small SplitButton', 'info')}
            />
            <SplitButton
              size="md"
              label="Medium (md)"
              variant="primary"
              icon={<Send className="h-4 w-4" strokeWidth={2} />}
              items={txMenuItems}
              onClick={() => showToast('Medium SplitButton', 'info')}
            />
            <SplitButton
              size="lg"
              label="Large (lg)"
              variant="primary"
              icon={<Send className="h-4 w-4" strokeWidth={2} />}
              items={txMenuItems}
              onClick={() => showToast('Large SplitButton', 'info')}
            />
          </div>
        </div>
      </Card>
    </div>
  );
}

export const buttonGroupDemoEntry: ComponentDemoEntry = {
  fileName: 'ButtonGroupDemo.tsx',
  Demo: ButtonGroupDemo,
  code: `import { Download, Minus, Plus, RotateCcw, Send } from 'lucide-react';
import { Button, ButtonGroup, SplitButton } from '@/shared/components';

export function ButtonGroupDemo() {
  return (
    <div className="space-y-6">
      <ButtonGroup orientation="vertical">
        <Button variant="outline" size="sm"><Plus className="h-3.5 w-3.5" /> Phóng to</Button>
        <Button variant="outline" size="sm"><RotateCcw className="h-3.5 w-3.5" /> Đặt lại</Button>
        <Button variant="outline" size="sm"><Minus className="h-3.5 w-3.5" /> Thu nhỏ</Button>
      </ButtonGroup>

      <SplitButton
        label="Gửi giao dịch"
        variant="primary"
        icon={<Send className="h-4 w-4" />}
        items={[
          { id: 'instant', label: 'Gửi tức thì' },
          { id: 'export', label: 'Xuất báo cáo', icon: <Download className="h-4 w-4" /> },
        ]}
        onClick={() => console.log('primary click')}
        onItemClick={(item) => console.log(item.id)}
      />
    </div>
  );
}`,
};
