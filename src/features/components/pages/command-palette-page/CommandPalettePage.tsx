import { useMemo, useState } from 'react';
import {
  Copy,
  Globe,
  Keyboard,
  MessageSquare,
  Moon,
  Route,
  Search,
  Send,
  Sun,
} from 'lucide-react';
import { useCommandPalette } from '@/core/contexts/command-palette.context';
import { useI18n } from '@/core/contexts/i18n.context';
import { useTheme } from '@/core/contexts/theme.context';
import { useToast } from '@/core/contexts/toast.context';
import {
  Alert,
  Button,
  Card,
  CommandPalette,
  Kbd,
  type CommandItem,
} from '@/shared/components';
import type { ComponentDemoEntry, ComponentDemoProps } from '@/features/components/types';

function CommandPaletteDemo({ onNavigate }: ComponentDemoProps) {
  const { t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const { open: openGlobal } = useCommandPalette();

  const [demoOpen, setDemoOpen] = useState(false);
  const [lastExecuted, setLastExecuted] = useState('');

  const demoCommands = useMemo<readonly CommandItem[]>(() => {
    const actionsGroup = t('command_palette.group_actions');
    const navGroup = t('command_palette.group_navigation');

    const notify = (label: string) => {
      setLastExecuted(label);
      showToast(`${t('command_palette.executed_toast')}: ${label}`, 'success');
    };

    return [
      {
        id: 'copy-address',
        title: t('command_palette.demo_copy_addr'),
        subtitle: t('command_palette.demo_copy_addr_sub'),
        group: actionsGroup,
        icon: <Copy className="h-4 w-4" strokeWidth={2.2} />,
        shortcut: ['C'],
        keywords: ['copy', 'address', 'wallet', 'sao chep'],
        action: () => notify(t('command_palette.demo_copy_addr')),
      },
      {
        id: 'create-tx',
        title: t('command_palette.demo_create_tx'),
        subtitle: t('command_palette.demo_create_tx_sub'),
        group: actionsGroup,
        icon: <Send className="h-4 w-4" strokeWidth={2.2} />,
        shortcut: ['N'],
        keywords: ['send', 'tx', 'transaction', 'transfer', 'giao dich'],
        action: () => notify(t('command_palette.demo_create_tx')),
      },
      {
        id: 'switch-network',
        title: t('command_palette.demo_switch_network'),
        subtitle: t('command_palette.demo_switch_network_sub'),
        group: actionsGroup,
        icon: <Globe className="h-4 w-4" strokeWidth={2.2} />,
        keywords: ['arbitrum', 'network', 'chain', 'mang'],
        action: () => notify(t('command_palette.demo_switch_network')),
      },
      {
        id: 'toggle-theme',
        title: t('command_palette.action_toggle_theme'),
        subtitle: t('command_palette.action_toggle_theme_sub'),
        group: actionsGroup,
        icon:
          theme === 'dark' ? (
            <Sun className="h-4 w-4" strokeWidth={2.2} />
          ) : (
            <Moon className="h-4 w-4" strokeWidth={2.2} />
          ),
        shortcut: ['T'],
        keywords: ['theme', 'dark', 'light', 'giao dien'],
        action: () => {
          toggleTheme();
          notify(t('command_palette.action_toggle_theme'));
        },
      },
      {
        id: 'go-timeline',
        title: t('command_palette.demo_view_logs'),
        subtitle: t('command_palette.demo_view_logs_sub'),
        group: navGroup,
        icon: <Route className="h-4 w-4" strokeWidth={2.2} />,
        shortcut: ['G', 'T'],
        keywords: ['timeline', 'history', 'logs', 'lich su'],
        action: () => onNavigate('/components/timeline'),
      },
      {
        id: 'go-popover',
        title: 'Popover',
        subtitle: '/components/popover',
        group: navGroup,
        icon: <MessageSquare className="h-4 w-4" strokeWidth={2.2} />,
        keywords: ['popover', 'overlay'],
        action: () => onNavigate('/components/popover'),
      },
    ];
  }, [onNavigate, showToast, t, theme, toggleTheme]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-5">
        <div>
          <h3 className="text-base font-extrabold text-slate-800 dark:text-white">
            {t('command_palette.card_title')}
          </h3>
          <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t('command_palette.card_desc')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" size="md" type="button" onClick={() => setDemoOpen(true)}>
            <Search className="h-4 w-4" strokeWidth={2.2} />
            {t('command_palette.open_btn')}
          </Button>

          <Button variant="outline" size="md" type="button" onClick={openGlobal}>
            <Keyboard className="h-4 w-4" strokeWidth={2.2} />
            Global
            <span className="ml-1 inline-flex items-center gap-1">
              <Kbd>Ctrl</Kbd>
              <Kbd>K</Kbd>
            </span>
          </Button>
        </div>

        {lastExecuted && (
          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            {t('command_palette.last_executed')}: {lastExecuted}
          </p>
        )}
      </Card>

      <Card className="flex flex-col justify-center">
        <Alert
          type="info"
          variant="soft"
          title={t('command_palette.global_tip_title')}
        >
          {t('command_palette.global_tip_desc')}
        </Alert>
      </Card>

      <CommandPalette
        items={demoCommands}
        isOpen={demoOpen}
        onOpenChange={setDemoOpen}
        enableGlobalShortcut={false}
      />
    </div>
  );
}

export const commandPaletteDemoEntry: ComponentDemoEntry = {
  fileName: 'CommandPaletteDemo.tsx',
  Demo: CommandPaletteDemo,
  code: `import { useState } from 'react';
import { Copy, Search, Send } from 'lucide-react';
import { Button, CommandPalette, type CommandItem } from '@/shared/components';

export function CommandPaletteDemo() {
  const [open, setOpen] = useState(false);

  const items: CommandItem[] = [
    {
      id: 'copy-address',
      title: 'Copy wallet address',
      subtitle: '0x71C...9A21',
      group: 'Quick Actions',
      icon: <Copy className="h-4 w-4" />,
      shortcut: ['C'],
      keywords: ['copy', 'wallet'],
      action: () => console.log('Copied!'),
    },
    {
      id: 'send-tx',
      title: 'Send transaction',
      group: 'Quick Actions',
      icon: <Send className="h-4 w-4" />,
      shortcut: ['N'],
      action: () => console.log('Send tx'),
    },
  ];

  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>
        <Search className="h-4 w-4" />
        Open Command Palette
      </Button>
      <CommandPalette
        items={items}
        isOpen={open}
        onOpenChange={setOpen}
        enableGlobalShortcut={false}
      />
    </>
  );
}`,
};
