import type { RefObject } from 'react';
import { useEffect, useMemo, useState } from 'react';
import type { TreeGroup, TreeItem, TreeItemKey } from '../core/index.js';
import type { TreeItemActions, VisibleTreeItem } from './tree-item-state.js';
import { getFirstItemKey, getVisibleItems } from './tree-item-state.js';

export interface TreeNavigation extends TreeItemActions {
  readonly activeKey: TreeItemKey | undefined;
  readonly visibleItems: readonly VisibleTreeItem[];
}

export const useActiveTreeItem = (
  treeRef: RefObject<HTMLDivElement | null>,
  items: ReadonlyArray<TreeGroup | TreeItem>,
): TreeNavigation => {
  const [activeKey, setActiveKey] = useState<TreeItemKey | undefined>(
    getFirstItemKey(items),
  );
  const visibleItems: readonly VisibleTreeItem[] = useMemo(
    (): readonly VisibleTreeItem[] => getVisibleItems(items),
    [items],
  );

  const focusItem = (key: TreeItemKey): void => {
    setActiveKey(key);
  };

  const focusItemAtOffset = (key: TreeItemKey, offset: number): void => {
    const itemIndex: number = visibleItems.findIndex(
      (visibleItem: VisibleTreeItem): boolean => visibleItem.item.key === key,
    );
    const nextItem: VisibleTreeItem | undefined = visibleItems.at(
      itemIndex + offset,
    );

    if (nextItem !== undefined) {
      setActiveKey(nextItem.item.key);
    }
  };

  useEffect((): void => {
    if (activeKey === undefined || treeRef.current === null) {
      return;
    }

    treeRef.current
      .querySelector<HTMLElement>(`[data-key="${String(activeKey)}"]`)
      ?.focus();
  }, [activeKey, treeRef]);

  return {
    activeKey: activeKey ?? getFirstItemKey(items),
    focusItem,
    focusItemAtOffset,
    visibleItems,
  };
};
