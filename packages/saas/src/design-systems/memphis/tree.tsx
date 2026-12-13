import { useRef } from 'react';
import type { PropsWithChildren, ReactElement, ReactNode } from 'react';
import type { TreeGroup, TreeItem, TreeProps } from '../core/index.js';
import classes from './tree.module.scss';
import { TreeItemComponent } from './tree-item.js';
import type { TreeItemActions } from './tree-item-state.js';
import { useActiveTreeItem } from './use-active-tree-item.js';

function TreeCanvas({ children }: Readonly<PropsWithChildren>): ReactElement {
  return (
    <div className={classes['canvas']}>
      <i className={classes['dots']} aria-hidden="true" />
      <i className={classes['mint']} aria-hidden="true" />
      <i className={classes['coral']} aria-hidden="true" />
      {children}
    </div>
  );
}

export default function Tree({
  items,
  label,
  labelledBy,
  multiselectable = false,
  onSelect,
  onToggle,
  orientation = 'vertical',
  required = false,
}: TreeProps): ReactElement {
  const treeRef = useRef<HTMLDivElement>(null);
  const treeNav = useActiveTreeItem(treeRef, items);

  const actions: TreeItemActions = {
    focusItem: treeNav.focusItem,
    focusItemAtOffset: treeNav.focusItemAtOffset,
    onSelect,
    onToggle,
  };

  const children: ReactNode = items.map(
    (item: TreeGroup | TreeItem): ReactElement => (
      <TreeItemComponent
        activeKey={treeNav.activeKey}
        actions={actions}
        item={item}
        key={item.key}
        parentKey={undefined}
        visibleItems={treeNav.visibleItems}
      />
    ),
  );

  return (
    <TreeCanvas>
      <div
        aria-label={label}
        aria-labelledby={labelledBy}
        aria-multiselectable={multiselectable}
        aria-orientation={orientation}
        aria-required={required}
        className={classes['tree']}
        ref={treeRef}
        role="tree"
      >
        {children}
      </div>
    </TreeCanvas>
  );
}
