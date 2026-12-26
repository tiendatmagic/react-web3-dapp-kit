import { Keyboard, List, Zap } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { Card, Kbd } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

const SINGLE_KEYS = ['Esc', 'Tab', 'Enter', 'Space', 'Shift', 'Ctrl', 'Alt', '⌘', '↑', '↓', '←', '→'];

const KEY_COMBOS: readonly (readonly string[])[] = [
  ['Ctrl', 'K'],
  ['⌘', 'K'],
  ['Ctrl', 'Shift', 'P'],
  ['Alt', 'Enter'],
  ['G', 'H'],
];

const SHORTCUT_ROWS: readonly { labelKey: string; keys: readonly string[] }[] = [
  { labelKey: 'kbd_demo.shortcut_palette', keys: ['Ctrl', 'K'] },
  { labelKey: 'kbd_demo.shortcut_search', keys: ['Ctrl', '/'] },
  { labelKey: 'kbd_demo.shortcut_save', keys: ['Ctrl', 'S'] },
  { labelKey: 'kbd_demo.shortcut_navigate', keys: ['↑', '↓'] },
  { labelKey: 'kbd_demo.shortcut_close', keys: ['Esc'] },
];

function KbdDemo() {
  const { t } = useI18n();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <h4 className="mb-4 flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
            <Keyboard className="h-3.5 w-3.5 text-[var(--color-primary)]" strokeWidth={2.2} />
            {t('kbd_demo.single_title')}
          </h4>

          <div className="flex flex-wrap items-center gap-2.5">
            {SINGLE_KEYS.map((key) => (
              <Kbd key={key} className="px-2.5 py-1.5 text-xs">
                {key}
              </Kbd>
            ))}
          </div>
        </Card>

        <Card>
          <h4 className="mb-4 flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
            <Zap className="h-3.5 w-3.5 text-[var(--color-primary)]" strokeWidth={2.2} />
            {t('kbd_demo.combos_title')}
          </h4>

          <div className="flex flex-wrap items-center gap-4">
            {KEY_COMBOS.map((combo, comboIdx) => (
              <div
                key={comboIdx}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/50 bg-slate-100/70 px-3 py-2 dark:border-slate-800/50 dark:bg-slate-950/40"
              >
                {combo.map((key, idx) => (
                  <span key={`${comboIdx}-${key}-${idx}`} className="inline-flex items-center gap-1.5">
                    <Kbd>{key}</Kbd>
                    {idx < combo.length - 1 && (
                      <span className="text-xs font-bold text-slate-400 select-none">+</span>
                    )}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h4 className="mb-4 flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
          <List className="h-3.5 w-3.5 text-[var(--color-primary)]" strokeWidth={2.2} />
          {t('kbd_demo.table_title')}
        </h4>

        <div className="max-w-2xl space-y-2">
          {SHORTCUT_ROWS.map((row) => (
            <div
              key={row.labelKey}
              className="flex items-center justify-between gap-4 rounded-xl border border-slate-200/40 bg-slate-100/70 px-4 py-3 dark:border-slate-800/40 dark:bg-slate-950/40"
            >
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {t(row.labelKey)}
              </span>
              <div className="inline-flex shrink-0 items-center gap-1">
                {row.keys.map((key, idx) => (
                  <span key={`${row.labelKey}-${key}-${idx}`} className="inline-flex items-center gap-1">
                    <Kbd>{key}</Kbd>
                    {idx < row.keys.length - 1 && (
                      <span className="text-[11px] font-bold text-slate-400 select-none">+</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export const kbdDemoEntry: ComponentDemoEntry = {
  fileName: 'KbdDemo.tsx',
  Demo: KbdDemo,
  code: `import { Kbd } from '@/shared/components';

export function KbdDemo() {
  return (
    <div className="inline-flex items-center gap-1.5">
      <Kbd>Ctrl</Kbd>
      <span className="text-xs font-bold text-slate-400">+</span>
      <Kbd>K</Kbd>
    </div>
  );
}`,
};
