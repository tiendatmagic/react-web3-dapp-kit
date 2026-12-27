import { useState } from 'react';
import { Badge, Card, TreeView, type TreeNode } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

const SAMPLE_NODES: TreeNode[] = [
  {
    id: 'src',
    label: 'src',
    badge: '3',
    children: [
      {
        id: 'core',
        label: 'core',
        children: [
          { id: 'chains', label: 'chains.config.ts', badge: '7 chains' },
          { id: 'tokens', label: 'tokens.config.ts' },
          { id: 'theme', label: 'theme.context.tsx' },
        ],
      },
      {
        id: 'shared',
        label: 'shared/components',
        children: [
          { id: 'button', label: 'Button.tsx' },
          { id: 'drawer', label: 'Drawer.tsx' },
          { id: 'modal', label: 'Modal.tsx' },
          { id: 'locked', label: 'Legacy.tsx', disabled: true, badge: 'Locked' },
        ],
      },
      { id: 'app', label: 'App.tsx' },
    ],
  },
  { id: 'pkg', label: 'package.json' },
];

function TreeViewDemo() {
  const [expanded, setExpanded] = useState<string[]>(['src', 'core']);
  const [checked, setChecked] = useState<string[]>(['chains', 'button']);
  const [selected, setSelected] = useState<string | null>('drawer');

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Searchable Checkable Tree
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Hỗ trợ checkbox 3 trạng thái (cha indeterminate), tìm kiếm tự mở nhánh và Expand/Collapse All.
          </p>
        </div>

        <TreeView
          nodes={SAMPLE_NODES}
          searchable
          checkable
          expandedIds={expanded}
          onExpandedIdsChange={setExpanded}
          checkedIds={checked}
          onCheckedIdsChange={setChecked}
          selectedId={selected}
          onSelectedIdChange={setSelected}
        />
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Trạng thái hiện tại
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Đồng bộ realtime khi chọn dòng hoặc đánh dấu node.
          </p>
        </div>
        <div className="space-y-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-2">
            <span>Selected:</span>
            <Badge variant="primary" size="sm">{selected ?? 'none'}</Badge>
          </div>
          <div className="space-y-1.5">
            <span>Checked ({checked.length}):</span>
            <div className="flex flex-wrap gap-1.5">
              {checked.length > 0 ? (
                checked.map((id) => (
                  <Badge key={id} variant="secondary" size="sm">{id}</Badge>
                ))
              ) : (
                <span className="text-slate-400">Chưa chọn mục nào</span>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export const treeViewDemoEntry: ComponentDemoEntry = {
  fileName: 'TreeViewDemo.tsx',
  Demo: TreeViewDemo,
  code: `import { useState } from 'react';
import { TreeView, type TreeNode } from '@/shared/components';

const NODES: TreeNode[] = [
  {
    id: 'src',
    label: 'src',
    children: [
      { id: 'app', label: 'App.tsx' },
      { id: 'main', label: 'main.tsx' },
    ],
  },
];

export function TreeViewDemo() {
  const [checked, setChecked] = useState<string[]>(['app']);

  return (
    <TreeView
      nodes={NODES}
      searchable
      checkable
      checkedIds={checked}
      onCheckedIdsChange={setChecked}
    />
  );
}`,
};
