import { useMemo, useState } from 'react';
import { Copy, Layers, QrCode, RefreshCw, Send, Trash2, X } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { useToast } from '@/core/contexts/toast.context';
import {
  Button,
  Card,
  SpeedDial,
  Switch,
  type SpeedDialAction,
} from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function SpeedDialDemo() {
  const { t } = useI18n();
  const { showToast } = useToast();
  const [showFixed, setShowFixed] = useState(false);
  const [closeOnSelect, setCloseOnSelect] = useState(true);
  const [controlledOpen, setControlledOpen] = useState(false);
  const [lastAction, setLastAction] = useState('');

  const actions = useMemo<readonly SpeedDialAction[]>(
    () => [
      {
        id: 'send',
        label: t('speed_dial.action_send'),
        icon: <Send strokeWidth={2} />,
        variant: 'primary',
      },
      {
        id: 'swap',
        label: t('speed_dial.action_swap'),
        icon: <RefreshCw strokeWidth={2} />,
        variant: 'default',
      },
      {
        id: 'scan',
        label: t('speed_dial.action_scan'),
        icon: <QrCode strokeWidth={2} />,
        variant: 'success',
      },
      {
        id: 'revoke',
        label: 'Revoke',
        icon: <Trash2 strokeWidth={2} />,
        variant: 'danger',
      },
      {
        id: 'locked',
        label: 'Locked',
        icon: <Copy strokeWidth={2} />,
        disabled: true,
      },
    ],
    [t],
  );

  const handleAction = (action: SpeedDialAction) => {
    setLastAction(action.label);
    showToast(`${t('speed_dial.clicked_toast')}: ${action.label}`, 'success');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="space-y-5 lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {t('speed_dial.directions_title')}
              </h2>
              <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                Đủ 4 hướng (up, down, right, left), biến thể action danger/disabled và closeOnSelect.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Switch
                type="inline"
                checked={closeOnSelect}
                onChange={setCloseOnSelect}
                label="closeOnSelect"
              />
              {lastAction && (
                <span className="font-mono text-xs font-bold text-primary">
                  {t('speed_dial.last_action')}: {lastAction}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-12">
            <div className="relative flex h-[368px] items-end justify-end overflow-visible rounded-xl border border-slate-200/50 bg-slate-100/70 pr-8 pb-6 sm:col-span-5 sm:pr-10 dark:border-slate-800/50 dark:bg-slate-950/40">
              <span className="form-label absolute top-3.5 left-4">{t('speed_dial.dir_up')}</span>
              <SpeedDial
                direction="up"
                closeOnSelect={closeOnSelect}
                actions={actions}
                onActionClick={handleAction}
              />
            </div>

            <div className="flex flex-col gap-4 sm:col-span-7">
              <div className="relative flex h-[176px] items-center justify-start overflow-visible rounded-xl border border-slate-200/50 bg-slate-100/70 pt-5 pl-6 dark:border-slate-800/50 dark:bg-slate-950/40">
                <span className="form-label absolute top-3.5 left-4">{t('speed_dial.dir_right')}</span>
                <SpeedDial
                  direction="right"
                  closeOnSelect={closeOnSelect}
                  actions={actions.slice(0, 3)}
                  onActionClick={handleAction}
                />
              </div>

              <div className="relative flex h-[176px] items-center justify-end overflow-visible rounded-xl border border-slate-200/50 bg-slate-100/70 pt-5 pr-6 dark:border-slate-800/50 dark:bg-slate-950/40">
                <span className="form-label absolute top-3.5 left-4">{t('speed_dial.dir_left')}</span>
                <SpeedDial
                  direction="left"
                  closeOnSelect={closeOnSelect}
                  actions={actions.slice(0, 3)}
                  onActionClick={handleAction}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="relative flex h-[280px] items-start justify-end overflow-visible rounded-xl border border-slate-200/50 bg-slate-100/70 pt-10 pr-8 dark:border-slate-800/50 dark:bg-slate-950/40">
              <span className="form-label absolute top-3.5 left-4">Down + Custom Icon</span>
              <SpeedDial
                direction="down"
                icon={<Layers className="h-5 w-5" strokeWidth={2} />}
                openIcon={<X className="h-5 w-5" strokeWidth={2} />}
                ariaLabel="Menu nhanh hướng xuống"
                actions={actions.slice(0, 3)}
                onActionClick={handleAction}
              />
            </div>

            <div className="flex h-[280px] flex-col justify-between rounded-xl border border-slate-200/50 bg-slate-100/70 p-4 dark:border-slate-800/50 dark:bg-slate-950/40">
              <div className="space-y-2">
                <span className="form-label">Controlled &amp; Disabled</span>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setControlledOpen((p) => !p)}
                  >
                    {controlledOpen ? 'Đóng từ ngoài' : 'Mở từ ngoài'}
                  </Button>
                </div>
              </div>
              <div className="flex items-end justify-between pb-2">
                <div className="space-y-1">
                  <span className="block text-[11px] font-bold text-slate-400">Disabled</span>
                  <SpeedDial disabled actions={actions.slice(0, 2)} />
                </div>
                <SpeedDial
                  direction="up"
                  open={controlledOpen}
                  onOpenChange={setControlledOpen}
                  actions={actions.slice(0, 3)}
                  onActionClick={handleAction}
                />
              </div>
            </div>
          </div>
        </Card>

        <Card className="space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {t('speed_dial.fixed_title')}
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              {t('speed_dial.fixed_desc')}
            </p>
          </div>

          <Switch
            checked={showFixed}
            onChange={setShowFixed}
            label={t('speed_dial.fixed_toggle')}
          />

          <p className="rounded-xl border border-slate-200/60 bg-slate-100/70 p-3 text-xs leading-relaxed font-semibold text-slate-500 dark:border-slate-800/60 dark:bg-slate-950/40 dark:text-slate-400">
            {showFixed ? t('speed_dial.fixed_on_hint') : t('speed_dial.fixed_off_hint')}
          </p>
        </Card>
      </div>

      {showFixed && (
        <SpeedDial
          position="fixed"
          direction="up"
          showBackdrop
          actions={actions}
          onActionClick={handleAction}
        />
      )}
    </div>
  );
}

export const speedDialDemoEntry: ComponentDemoEntry = {
  fileName: 'SpeedDialDemo.tsx',
  Demo: SpeedDialDemo,
  code: `import { QrCode, RefreshCw, Send, Trash2 } from 'lucide-react';
import { SpeedDial, type SpeedDialAction } from '@/shared/components';

const actions: SpeedDialAction[] = [
  { id: 'send', label: 'Send', icon: <Send />, variant: 'primary' },
  { id: 'swap', label: 'Swap', icon: <RefreshCw /> },
  { id: 'scan', label: 'Scan QR', icon: <QrCode />, variant: 'success' },
  { id: 'revoke', label: 'Revoke', icon: <Trash2 />, variant: 'danger' },
];

export function SpeedDialDemo() {
  return (
    <SpeedDial
      position="fixed"
      direction="up"
      showBackdrop
      actions={actions}
      onActionClick={(action) => console.log(action.id)}
    />
  );
}`,
};
