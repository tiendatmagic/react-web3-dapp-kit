import { useMemo, useState } from 'react';
import {
  Activity,
  Bell,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { useToast } from '@/core/contexts/toast.context';
import { useTxModal } from '@/core/contexts/tx-modal.context';
import {
  Accordion,
  AccordionItem,
  ActionStepper,
  Alert,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Checkbox,
  ConfirmModal,
  ConnectWalletButton,
  CopyToClipboard,
  DatePicker,
  DateTimeRange,
  EmptyState,
  Input,
  KeyValueList,
  LanguageSelector,
  Modal,
  NetworkBadge,
  PageHeader,
  Pagination,
  ProgressBar,
  Radio,
  SectionHeader,
  Select,
  Skeleton,
  SkeletonLoader,
  StatCard,
  Switch,
  TabGroup,
  Table,
  ThemeSwitcher,
  Timeline,
  Tooltip,
  type DateRangeValue,
  type StepState,
  type TableColumn,
  type TimelineItem,
} from '@/shared/components';
import type { AppRoute } from '@/shared/layout/Header';

type CategoryFilter = 'all' | 'feedback' | 'forms' | 'data' | 'web3';

interface DemoAssetRow {
  id: string;
  asset: string;
  network: string;
  balance: number;
  status: 'active' | 'pending';
}

const DEMO_ROWS: DemoAssetRow[] = [
  { id: '1', asset: 'BNB', network: 'BSC Mainnet', balance: 2.45, status: 'active' },
  { id: '2', asset: 'USDT', network: 'BSC Mainnet', balance: 1520.0, status: 'active' },
  { id: '3', asset: 'USDC', network: 'BSC Mainnet', balance: 640.5, status: 'active' },
  { id: '4', asset: 'tBNB', network: 'BSC Testnet', balance: 1.2, status: 'pending' },
  { id: '5', asset: 'WBNB', network: 'BSC Mainnet', balance: 0.75, status: 'active' },
  { id: '6', asset: 'USDT', network: 'BSC Testnet', balance: 500.0, status: 'pending' },
];

interface ComponentsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function ComponentsPage({ onNavigate }: ComponentsPageProps) {
  const { t } = useI18n();
  const { showToast } = useToast();
  const { showTxModal } = useTxModal();

  const [category, setCategory] = useState<CategoryFilter>('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [textVal, setTextVal] = useState('');
  const [passwordVal, setPasswordVal] = useState('');
  const [textareaVal, setTextareaVal] = useState('');
  const [checked, setChecked] = useState(true);
  const [indeterminate, setIndeterminate] = useState(true);
  const [switchOn, setSwitchOn] = useState(true);
  const [radioVal, setRadioVal] = useState<'standard' | 'fast' | 'instant'>('fast');
  const [selectSingle, setSelectSingle] = useState<string>('bsc');
  const [selectMulti, setSelectMulti] = useState<string[]>(['usdt', 'bnb']);
  const [dateVal, setDateVal] = useState<Date | null>(new Date());
  const [rangeVal, setRangeVal] = useState<DateRangeValue>({
    startDate: null,
    endDate: null,
  });

  const [tableLoading, setTableLoading] = useState(false);
  const [tableEmpty, setTableEmpty] = useState(false);
  const [selectedKeys, setSelectedKeys] = useState<(string | number)[]>(['1']);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(4);
  const [stepPhase, setStepPhase] = useState<0 | 1 | 2>(1);

  const showSection = (group: Exclude<CategoryFilter, 'all'>) =>
    category === 'all' || category === group;

  const chainOptions = useMemo(
    () => [
      { label: 'BSC Mainnet (56)', value: 'bsc' },
      { label: 'BSC Testnet (97)', value: 'bsc-testnet' },
      { label: 'Ethereum (1)', value: 'eth' },
      { label: 'Polygon (137)', value: 'polygon' },
    ],
    [],
  );

  const tokenOptions = useMemo(
    () => [
      { label: 'USDT', value: 'usdt' },
      { label: 'USDC', value: 'usdc' },
      { label: 'BNB', value: 'bnb' },
      { label: 'WBNB', value: 'wbnb' },
    ],
    [],
  );

  const tableColumns = useMemo<TableColumn<DemoAssetRow>[]>(
    () => [
      {
        key: 'asset',
        label: t('components.demo.col_name'),
        sortable: true,
        render: (val) => <span className="font-extrabold text-slate-900 dark:text-white">{val}</span>,
      },
      {
        key: 'network',
        label: t('components.demo.col_network'),
        sortable: true,
      },
      {
        key: 'balance',
        label: t('components.demo.col_balance'),
        sortable: true,
        align: 'right',
        render: (val) => (
          <span className="font-mono font-bold tabular-nums">
            {Number(val).toLocaleString('en-US', { maximumFractionDigits: 4 })}
          </span>
        ),
      },
      {
        key: 'status',
        label: t('components.demo.col_status'),
        align: 'center',
        render: (val) => (
          <Badge variant={val === 'active' ? 'success' : 'warning'} size="sm">
            {val === 'active'
              ? t('components.demo.status_active')
              : t('components.demo.status_pending')}
          </Badge>
        ),
      },
    ],
    [t],
  );

  const visibleRows = useMemo(() => {
    if (tableEmpty) return [];
    const start = (page - 1) * perPage;
    return DEMO_ROWS.slice(start, start + perPage);
  }, [page, perPage, tableEmpty]);

  const timelineItems = useMemo<TimelineItem[]>(
    () => [
      {
        id: 't1',
        title: t('components.demo.tl_1_title'),
        description: t('components.demo.tl_1_desc'),
        time: '12:00',
        status: 'success',
      },
      {
        id: 't2',
        title: t('components.demo.tl_2_title'),
        description: t('components.demo.tl_2_desc'),
        time: '12:01',
        status: 'primary',
        active: true,
      },
      {
        id: 't3',
        title: t('components.demo.tl_3_title'),
        description: t('components.demo.tl_3_desc'),
        time: t('components.demo.status_pending'),
        status: 'neutral',
      },
    ],
    [t],
  );

  const stepStates: [StepState, StepState] =
    stepPhase === 0
      ? ['active', 'upcoming']
      : stepPhase === 1
        ? ['loading', 'upcoming']
        : ['done', 'active'];

  return (
    <div className="space-y-8">
      <Breadcrumb
        items={[{ label: t('nav.components') }]}
        onHomeClick={() => onNavigate('home')}
      />

      <PageHeader
        title={t('components.title')}
        description={t('components.subtitle')}
        actions={
          <TabGroup<CategoryFilter>
            value={category}
            onChange={setCategory}
            size="sm"
            options={[
              { value: 'all', label: t('components.tabs.all') },
              { value: 'feedback', label: t('components.tabs.feedback') },
              { value: 'forms', label: t('components.tabs.forms') },
              { value: 'data', label: t('components.tabs.data') },
              { value: 'web3', label: t('components.tabs.web3') },
            ]}
          />
        }
      />

      {showSection('feedback') && (
        <div className="space-y-6">
          <section className="space-y-3">
            <SectionHeader title={t('components.sections.buttons')} />
            <Card className="flex flex-wrap items-center gap-3">
              <Button variant="primary">{t('components.demo.primary')}</Button>
              <Button variant="secondary">{t('components.demo.secondary')}</Button>
              <Button variant="outline">{t('components.demo.outline')}</Button>
              <Button variant="ghost">{t('components.demo.ghost')}</Button>
              <Button variant="danger">{t('components.demo.danger')}</Button>
              <Button variant="primary" loading>
                {t('components.demo.loading_btn')}
              </Button>
              <Tooltip content={t('components.demo.tooltip_text')}>
                <Button variant="outline" size="sm">
                  {t('components.demo.tooltip_hint')}
                </Button>
              </Tooltip>
            </Card>
          </section>

          <section className="space-y-3">
            <SectionHeader title={t('components.sections.badges')} />
            <Card className="flex flex-wrap items-center gap-3">
              <Badge variant="primary">Primary</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="success" pulse>
                Success
              </Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="neutral">Neutral</Badge>
              <Badge variant="ultra">Ultra</Badge>
              <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200/60 bg-slate-100/70 px-3 py-1.5 dark:border-slate-800/60 dark:bg-slate-950/40">
                <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
                  0x0000...dEaD
                </span>
                <CopyToClipboard text="0x000000000000000000000000000000000000dEaD" size="sm" />
              </div>
            </Card>
          </section>

          <section className="space-y-3">
            <SectionHeader title={t('components.sections.alerts')} />
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <Alert type="info" variant="soft" title={t('components.demo.alert_info_title')}>
                {t('components.demo.alert_info_body')}
              </Alert>
              <Alert type="success" variant="accent" title={t('components.demo.alert_success_title')}>
                {t('components.demo.alert_success_body')}
              </Alert>
              <Alert type="warning" variant="bordered" title={t('components.demo.alert_warning_title')}>
                {t('components.demo.alert_warning_body')}
              </Alert>
              <Alert type="error" variant="accent" title={t('components.demo.alert_error_title')}>
                {t('components.demo.alert_error_body')}
              </Alert>
            </div>
          </section>

          <section className="space-y-3">
            <SectionHeader title={t('components.sections.stats')} />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <StatCard
                title={t('components.demo.stat_tvl')}
                value="$1.24M"
                changeValue="+12.4%"
                changeType="increase"
                icon={<Layers className="h-5 w-5" strokeWidth={2} />}
              />
              <StatCard
                title={t('components.demo.stat_users')}
                value="4,820"
                changeValue="+5.1%"
                changeType="increase"
                icon={<Users className="h-5 w-5" strokeWidth={2} />}
              />
              <StatCard
                title={t('components.demo.stat_uptime')}
                value="99.98%"
                subtitle={t('components.demo.stat_uptime_sub')}
                icon={<Activity className="h-5 w-5" strokeWidth={2} />}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card className="space-y-3">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t('components.demo.progress_label')}
                  </span>
                  <span className="tabular-nums text-primary">68%</span>
                </div>
                <ProgressBar value={68} size="md" ariaLabel={t('components.demo.progress_label')} />
              </Card>
              <Card>
                <KeyValueList
                  items={[
                    { label: t('components.demo.kv_chain'), value: 'BEP-20 (BSC)' },
                    { label: t('components.demo.kv_theme'), value: '#0d9488 / #0284c7' },
                    { label: t('components.demo.kv_font'), value: 'Quicksand' },
                  ]}
                />
              </Card>
            </div>
          </section>

          <section className="space-y-3">
            <SectionHeader title={t('components.sections.overlays')} />
            <Card className="flex flex-wrap items-center gap-3">
              <Button variant="primary" onClick={() => setModalOpen(true)}>
                {t('components.demo.open_modal')}
              </Button>
              <Button variant="danger-light" onClick={() => setConfirmOpen(true)}>
                {t('components.demo.open_confirm')}
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  showTxModal({
                    txHash: '0x9f2e6c8a1b4d7e3f5a0c2b8d4e6f1a9c3b5d7e8f0a1b2c3d4e5f6a7b8c9d0e1f',
                    chainId: 97,
                    title: t('components.demo.tx_modal_title'),
                    amount: '0.25',
                    symbol: 'tBNB',
                    toAddress: '0x000000000000000000000000000000000000dEaD',
                    status: 'pending',
                  })
                }
              >
                {t('components.demo.open_tx_modal')}
              </Button>
              <Button
                variant="outline"
                onClick={() => showToast(t('components.demo.toast_sample_success'), 'success')}
              >
                {t('components.demo.toast_success')}
              </Button>
              <Button
                variant="outline"
                onClick={() => showToast(t('components.demo.toast_sample_warning'), 'warning')}
              >
                {t('components.demo.toast_warning')}
              </Button>
              <Button
                variant="outline"
                onClick={() => showToast(t('components.demo.toast_sample_error'), 'error')}
              >
                {t('components.demo.toast_error')}
              </Button>
            </Card>
          </section>

          <section className="space-y-3">
            <SectionHeader title={t('components.sections.loading')} />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card>
                <EmptyState
                  icon={<Sparkles className="h-6 w-6" strokeWidth={2} />}
                  title={t('components.demo.empty_title')}
                  description={t('components.demo.empty_desc')}
                  size="sm"
                />
              </Card>
              <Card className="space-y-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3.5 w-2/3 rounded" />
                    <Skeleton className="h-3 w-1/3 rounded" />
                  </div>
                </div>
                <SkeletonLoader type="list" />
              </Card>
            </div>
          </section>
        </div>
      )}

      {showSection('forms') && (
        <div className="space-y-6">
          <section className="space-y-3">
            <SectionHeader title={t('components.sections.inputs')} />
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <Card className="space-y-4">
                <Input
                  label={t('components.demo.input_text_label')}
                  placeholder={t('components.demo.input_text_placeholder')}
                  value={textVal}
                  onChange={(e) => setTextVal(e.target.value)}
                  prefixIcon={<Bell className="h-4 w-4" strokeWidth={2} />}
                />
                <Input
                  type="password"
                  label={t('components.demo.input_password_label')}
                  placeholder={t('components.demo.input_password_placeholder')}
                  value={passwordVal}
                  onChange={(e) => setPasswordVal(e.target.value)}
                />
                <Input
                  multiline
                  rows={3}
                  label={t('components.demo.input_textarea_label')}
                  placeholder={t('components.demo.input_textarea_placeholder')}
                  value={textareaVal}
                  onChange={(e) => setTextareaVal(e.target.value)}
                />
              </Card>

              <Card className="space-y-5">
                <div className="space-y-3">
                  <Checkbox
                    checked={checked}
                    onChange={setChecked}
                    label={t('components.demo.checkbox_label')}
                  />
                  <Checkbox
                    checked={false}
                    indeterminate={indeterminate}
                    onChange={() => setIndeterminate((v) => !v)}
                    label={t('components.demo.checkbox_indeterminate')}
                  />
                </div>

                <Switch
                  type="full"
                  checked={switchOn}
                  onChange={setSwitchOn}
                  label={t('components.demo.switch_label')}
                  description={t('components.demo.switch_desc')}
                />

                <div className="flex flex-wrap gap-5">
                  <Radio
                    name="tx-speed"
                    value="standard"
                    checked={radioVal === 'standard'}
                    onChange={setRadioVal}
                    label={t('components.demo.radio_a')}
                  />
                  <Radio
                    name="tx-speed"
                    value="fast"
                    checked={radioVal === 'fast'}
                    onChange={setRadioVal}
                    label={t('components.demo.radio_b')}
                  />
                  <Radio
                    name="tx-speed"
                    value="instant"
                    checked={radioVal === 'instant'}
                    onChange={setRadioVal}
                    label={t('components.demo.radio_c')}
                  />
                </div>
              </Card>
            </div>
          </section>

          <section className="space-y-3">
            <SectionHeader title={t('components.sections.pickers')} />
            <Card className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Select
                label={t('components.demo.select_label')}
                options={chainOptions}
                value={selectSingle}
                onChange={setSelectSingle}
                showSearch
              />
              <Select
                multiple
                label={t('components.demo.select_multi_label')}
                options={tokenOptions}
                value={selectMulti}
                onChange={setSelectMulti}
              />
              <DatePicker
                label={t('components.demo.datepicker_label')}
                value={dateVal}
                onChange={setDateVal}
                enableTime
              />
              <DateTimeRange
                label={t('components.demo.daterange_label')}
                value={rangeVal}
                onChange={setRangeVal}
                showPresets
              />
            </Card>
          </section>
        </div>
      )}

      {showSection('data') && (
        <div className="space-y-6">
          <section className="space-y-3">
            <SectionHeader title={t('components.sections.tabs_accordion')} />
            <Card className="space-y-4">
              <Accordion defaultExpanded={['a1']}>
                <AccordionItem id="a1" title={t('components.demo.acc_1_title')}>
                  {t('components.demo.acc_1_body')}
                </AccordionItem>
                <AccordionItem id="a2" title={t('components.demo.acc_2_title')}>
                  {t('components.demo.acc_2_body')}
                </AccordionItem>
                <AccordionItem id="a3" title={t('components.demo.acc_3_title')}>
                  {t('components.demo.acc_3_body')}
                </AccordionItem>
              </Accordion>
            </Card>
          </section>

          <section className="space-y-3">
            <SectionHeader
              title={t('components.sections.table')}
              actions={
                <div className="flex flex-wrap items-center gap-4">
                  <Switch
                    type="inline"
                    checked={tableLoading}
                    onChange={setTableLoading}
                    label={t('components.demo.table_loading')}
                  />
                  <Switch
                    type="inline"
                    checked={tableEmpty}
                    onChange={setTableEmpty}
                    label={t('components.demo.table_empty')}
                  />
                </div>
              }
            />
            <Card className="space-y-4">
              <Table<DemoAssetRow>
                columns={tableColumns}
                data={visibleRows}
                rowKey={(row) => row.id}
                loading={tableLoading}
                selectable
                selectedKeys={selectedKeys}
                onSelectionChange={setSelectedKeys}
              />
              <Pagination
                variant="table"
                currentPage={page}
                totalItems={tableEmpty ? 0 : DEMO_ROWS.length}
                itemsPerPage={perPage}
                perPageOptions={[2, 4, 6]}
                selectedCount={selectedKeys.length}
                onPageChange={setPage}
                onItemsPerPageChange={(size) => {
                  setPerPage(size);
                  setPage(1);
                }}
              />
            </Card>
          </section>

          <section className="space-y-3">
            <SectionHeader
              title={t('components.sections.timeline')}
              actions={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setStepPhase((p) => (((p + 1) % 3) as 0 | 1 | 2))}
                >
                  {t('components.demo.stepper_toggle')}
                </Button>
              }
            />
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <Card>
                <Timeline items={timelineItems} />
              </Card>
              <Card className="flex flex-col justify-center gap-4">
                <ActionStepper
                  steps={[
                    { label: t('tx.step_approve', { symbol: 'USDT' }), state: stepStates[0] },
                    { label: t('tx.step_buy', { symbol: 'TOKEN' }), state: stepStates[1] },
                  ]}
                />
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <ShieldCheck className="h-4 w-4 text-primary" strokeWidth={2} />
                  <span>{t('components.demo.stepper_hint')}</span>
                </div>
              </Card>
            </div>
          </section>
        </div>
      )}

      {showSection('web3') && (
        <section className="space-y-3">
          <SectionHeader title={t('components.sections.web3')} />
          <Card className="flex flex-wrap items-center gap-3">
            <ConnectWalletButton />
            <NetworkBadge />
            <LanguageSelector />
            <ThemeSwitcher />
            <Button variant="outline" onClick={() => onNavigate('web3-demo')}>
              <Wallet className="h-4 w-4" strokeWidth={2} />
              {t('nav.web3_demo')}
            </Button>
          </Card>
        </section>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={t('components.demo.modal_title')}
        size="md"
      >
        <div className="space-y-4">
          <p className="text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-300">
            {t('components.demo.modal_body')}
          </p>
          <Select
            label={t('components.demo.select_label')}
            options={chainOptions}
            value={selectSingle}
            onChange={setSelectSingle}
            showSearch
          />
          <div className="flex justify-end">
            <Button variant="primary" onClick={() => setModalOpen(false)}>
              {t('common.done')}
            </Button>
          </div>
        </div>
      </Modal>

      <ConfirmModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          showToast(t('components.demo.confirm_done'), 'success');
        }}
        title={t('components.demo.confirm_title')}
        description={t('components.demo.confirm_body')}
        confirmVariant="primary"
      />
    </div>
  );
}
