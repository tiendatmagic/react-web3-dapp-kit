import { useMemo, useState, type ReactNode } from 'react';
import { ChevronRight, FileText, Folder } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { Badge } from '@/shared/components/Badge';
import { Checkbox } from '@/shared/components/Checkbox';
import { SearchInput } from '@/shared/components/SearchInput';

export interface TreeNode {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: string;
  disabled?: boolean;
  children?: readonly TreeNode[];
}

export interface TreeViewProps {
  nodes: readonly TreeNode[];
  expandedIds?: readonly string[];
  onExpandedIdsChange?: (ids: string[]) => void;
  checkedIds?: readonly string[];
  onCheckedIdsChange?: (ids: string[]) => void;
  selectedId?: string | null;
  onSelectedIdChange?: (id: string) => void;
  onNodeClick?: (node: TreeNode) => void;
  checkable?: boolean;
  selectable?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  showIcons?: boolean;
  indentPx?: number;
  className?: string;
}

interface FilteredTreeNode {
  node: TreeNode;
  hasChildren: boolean;
  matched: boolean;
  descendantMatches: boolean;
  children: FilteredTreeNode[];
}

function filterTreeNodes(nodes: readonly TreeNode[], q: string): FilteredTreeNode[] {
  const out: FilteredTreeNode[] = [];
  for (const node of nodes) {
    const rawChildren = node.children ?? [];
    const hasChildren = rawChildren.length > 0;
    const selfMatches = !q || node.label.toLowerCase().includes(q);
    const children = hasChildren ? filterTreeNodes(rawChildren, q) : [];
    const descendantMatches = Boolean(q && children.length > 0);
    if (q && !selfMatches && !descendantMatches) continue;
    out.push({
      node,
      hasChildren,
      matched: Boolean(q && selfMatches),
      descendantMatches,
      children,
    });
  }
  return out;
}

function collectLeafIds(node: TreeNode): string[] {
  if (!node.children?.length) return node.disabled ? [] : [node.id];
  const out: string[] = [];
  for (const child of node.children) {
    out.push(...collectLeafIds(child));
  }
  return out;
}

export function TreeView({
  nodes,
  expandedIds,
  onExpandedIdsChange,
  checkedIds,
  onCheckedIdsChange,
  selectedId = null,
  onSelectedIdChange,
  onNodeClick,
  checkable = false,
  selectable = true,
  searchable = false,
  searchPlaceholder,
  showIcons = true,
  indentPx = 22,
  className = '',
}: TreeViewProps) {
  const { t } = useI18n();
  const [internalExpanded, setInternalExpanded] = useState<string[]>([]);
  const [internalChecked, setInternalChecked] = useState<string[]>([]);
  const [internalSelected, setInternalSelected] = useState<string | null>(selectedId);
  const [query, setQuery] = useState('');

  const expandedSet = useMemo(
    () => new Set(expandedIds ?? internalExpanded),
    [expandedIds, internalExpanded],
  );
  const checkedSet = useMemo(
    () => new Set(checkedIds ?? internalChecked),
    [checkedIds, internalChecked],
  );
  const activeSelectedId = onSelectedIdChange ? selectedId : internalSelected;

  const queryNormalized = query.trim().toLowerCase();
  const filteredTree = useMemo<FilteredTreeNode[]>(
    () => filterTreeNodes(nodes, queryNormalized),
    [nodes, queryNormalized],
  );

  function setExpandedNext(next: Set<string>) {
    const arr = Array.from(next);
    if (!expandedIds) setInternalExpanded(arr);
    onExpandedIdsChange?.(arr);
  }

  function toggleExpand(node: TreeNode) {
    if (!node.children?.length) return;
    const next = new Set(expandedSet);
    if (next.has(node.id)) next.delete(node.id);
    else next.add(node.id);
    setExpandedNext(next);
  }

  function toggleCheck(node: TreeNode, nextChecked: boolean) {
    if (node.disabled) return;
    const next = new Set(checkedSet);
    const ids = collectLeafIds(node);
    for (const id of ids) {
      if (nextChecked) next.add(id);
      else next.delete(id);
    }
    const arr = Array.from(next);
    if (!checkedIds) setInternalChecked(arr);
    onCheckedIdsChange?.(arr);
  }

  function expandAll() {
    const all = new Set<string>();
    const collect = (list: readonly TreeNode[]) => {
      for (const n of list) {
        if (n.children?.length) {
          all.add(n.id);
          collect(n.children);
        }
      }
    };
    collect(nodes);
    setExpandedNext(all);
  }

  function collapseAll() {
    setExpandedNext(new Set());
  }

  function renderBranch(items: FilteredTreeNode[], level: number): ReactNode {
    return items.map(({ node, hasChildren, matched, descendantMatches, children }) => {
      const expanded = queryNormalized
        ? hasChildren && descendantMatches
        : expandedSet.has(node.id);
      const leaves = hasChildren ? collectLeafIds(node) : [];
      const checkedCount = hasChildren ? leaves.filter((id) => checkedSet.has(id)).length : 0;
      const isChecked = hasChildren ? leaves.length > 0 && checkedCount === leaves.length : checkedSet.has(node.id);
      const isIndeterminate = hasChildren && checkedCount > 0 && checkedCount < leaves.length;
      const isSelected = selectable && activeSelectedId === node.id;

      return (
        <div key={node.id} role="none">
          <div
            role="treeitem"
            aria-expanded={hasChildren ? expanded : undefined}
            aria-selected={selectable ? isSelected : undefined}
            style={{ paddingLeft: `${level * indentPx + 8}px` }}
            onClick={() => {
              if (node.disabled) return;
              if (selectable) {
                if (!onSelectedIdChange) setInternalSelected(node.id);
                onSelectedIdChange?.(node.id);
              }
              onNodeClick?.(node);
            }}
            className={`flex items-center gap-2 rounded-lg pr-2.5 py-1.5 text-sm select-none transition-[background-color] duration-150 ${
              node.disabled
                ? 'cursor-not-allowed opacity-45'
                : isSelected
                  ? 'cursor-pointer bg-primary/10 font-bold text-primary'
                  : 'cursor-pointer font-semibold text-slate-700 hover:bg-slate-100/80 dark:text-slate-300 dark:hover:bg-slate-800/60'
            }`}
          >
            {hasChildren ? (
              <button
                type="button"
                aria-label={expanded ? t('tree.collapse') : t('tree.expand')}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpand(node);
                }}
                className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-white"
              >
                <ChevronRight
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    expanded ? 'rotate-90' : ''
                  }`}
                  strokeWidth={2.4}
                />
              </button>
            ) : (
              <span className="h-5 w-5 shrink-0" />
            )}

            {checkable && (
              <span onClick={(e) => e.stopPropagation()} className="flex shrink-0 items-center">
                <Checkbox
                  compact
                  checked={isChecked}
                  indeterminate={isIndeterminate}
                  disabled={node.disabled}
                  onChange={(next) => toggleCheck(node, next)}
                />
              </span>
            )}

            {showIcons && (
              <span className="flex shrink-0 items-center text-slate-400 dark:text-slate-500">
                {node.icon ??
                  (hasChildren ? (
                    <Folder className="h-4 w-4 text-primary/80" strokeWidth={2} />
                  ) : (
                    <FileText className="h-4 w-4" strokeWidth={1.8} />
                  ))}
              </span>
            )}

            <span className={`min-w-0 flex-1 truncate ${matched ? 'text-primary font-extrabold' : ''}`}>
              {node.label}
            </span>

            {node.badge && (
              <Badge variant="neutral" size="sm">
                {node.badge}
              </Badge>
            )}
          </div>

          {hasChildren && children.length > 0 && (
            <div
              role="group"
              inert={!expanded}
              className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="space-y-0.5 pt-0.5">
                  {renderBranch(children, level + 1)}
                </div>
              </div>
            </div>
          )}
        </div>
      );
    });
  }

  return (
    <div className={`w-full space-y-2.5 ${className}`.trim()}>
      {(searchable || nodes.some((n) => n.children?.length)) && (
        <div className="flex flex-wrap items-center gap-2">
          {searchable && (
            <div className="min-w-44 flex-1">
              <SearchInput
                size="sm"
                value={query}
                onChange={setQuery}
                placeholder={searchPlaceholder ?? t('tree.search_placeholder')}
              />
            </div>
          )}
          <div className="flex shrink-0 items-center gap-1.5 text-xs font-bold">
            <button
              type="button"
              onClick={expandAll}
              className="cursor-pointer rounded-lg px-2 py-1 text-slate-500 select-none hover:bg-slate-100 hover:text-primary dark:text-slate-400 dark:hover:bg-slate-800"
            >
              {t('tree.expand_all')}
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="cursor-pointer rounded-lg px-2 py-1 text-slate-500 select-none hover:bg-slate-100 hover:text-primary dark:text-slate-400 dark:hover:bg-slate-800"
            >
              {t('tree.collapse_all')}
            </button>
          </div>
        </div>
      )}

      {filteredTree.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-200 px-4 py-6 text-center text-xs font-semibold text-slate-400 dark:border-slate-800">
          {t('common.no_results')}
        </p>
      ) : (
        <div role="tree" className="space-y-0.5">
          {renderBranch(filteredTree, 0)}
        </div>
      )}
    </div>
  );
}
