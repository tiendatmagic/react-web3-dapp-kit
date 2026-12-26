import { useMemo, useState } from 'react';
import { Copy, QrCode, RefreshCw, Send } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { useToast } from '@/core/contexts/toast.context';
import { Card, SpeedDial, Switch, type SpeedDialAction } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function SpeedDialDemo() {
  const { t } = useI18n();
  const { showToast } = useToast();
  const [showFixed, setShowFixed] = useState(false);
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
        id: 'copy',
        label: t('speed_dial.action_copy'),
        icon: <Copy strokeWidth={2} />,
        variant: 'default',
      },
    ],
    [t],
  );

  const handleAction = (action: SpeedDialAction) => {
    setLastAction(action.label);
    showToast(`${t('speed_dial.clicked_toast')}: ${action.label}`, 'success');
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <Card className="space-y-5 lg:col-span-2">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-extrabold text-slate-800 dark:text-white">
              {t('speed_dial.directions_title')}
            </h3>
            <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t('speed_dial.directions_desc')}
            </p>
          </div>

          {lastAction && (
            <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
              {t('speed_dial.last_action')}: {lastAction}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-12">
          <div className="relative flex h-[368px] items-end justify-end overflow-visible rounded-xl border border-slate-200/50 bg-slate-100/70 pr-8 pb-6 sm:col-span-5 sm:pr-10 dark:border-slate-800/50 dark:bg-slate-950/40">
            <span className="form-label absolute top-3.5 left-4">{t('speed_dial.dir_up')}</span>
            <SpeedDial direction="up" actions={actions} onActionClick={handleAction} />
          </div>

          <div className="flex flex-col gap-4 sm:col-span-7">
            <div className="relative flex h-[176px] items-center justify-start overflow-visible rounded-xl border border-slate-200/50 bg-slate-100/70 pt-5 pl-6 dark:border-slate-800/50 dark:bg-slate-950/40">
              <span className="form-label absolute top-3.5 left-4">
                {t('speed_dial.dir_right')}
              </span>
              <SpeedDial
                direction="right"
                actions={actions.slice(0, 3)}
                onActionClick={handleAction}
              />
            </div>

            <div className="relative flex h-[176px] items-center justify-end overflow-visible rounded-xl border border-slate-200/50 bg-slate-100/70 pt-5 pr-6 dark:border-slate-800/50 dark:bg-slate-950/40">
              <span className="form-label absolute top-3.5 left-4">{t('speed_dial.dir_left')}</span>
              <SpeedDial
                direction="left"
                actions={actions.slice(0, 3)}
                onActionClick={handleAction}
              />
            </div>
          </div>
        </div>
      </Card>

      <Card className="space-y-4">
        <div>
          <h3 className="text-base font-extrabold text-slate-800 dark:text-white">
            {t('speed_dial.fixed_title')}
          </h3>
          <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t('speed_dial.fixed_desc')}
          </p>
        </div>

        <div className="pt-2">
          <Switch
            type="inline"
            checked={showFixed}
            onChange={setShowFixed}
            label={t('speed_dial.fixed_toggle')}
          />
        </div>
      </Card>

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
  code: `import { Copy, QrCode, RefreshCw, Send } from 'lucide-react';
import { SpeedDial, type SpeedDialAction } from '@/shared/components';

const actions: SpeedDialAction[] = [
  { id: 'send', label: 'Send Token', icon: <Send strokeWidth={2} />, variant: 'primary' },
  { id: 'swap', label: 'Swap', icon: <RefreshCw strokeWidth={2} /> },
  { id: 'scan', label: 'Scan QR', icon: <QrCode strokeWidth={2} />, variant: 'success' },
  { id: 'copy', label: 'Copy Address', icon: <Copy strokeWidth={2} /> },
];

export function SpeedDialDemo() {
  return (
    <SpeedDial
      direction="up"
      position="fixed"
      showBackdrop
      actions={actions}
      onActionClick={(action) => console.log(action.id)}
    />
  );
}`,
};
