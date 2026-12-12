import {
  type TreeGroup,
  type TreeItem,
  type TreeItemKey,
} from '../core/index.js';

export interface VisibleTreeItem {
  readonly item: TreeGroup | TreeItem;
  readonly parentKey?: TreeItemKey | undefined;
}

export interface TreeItemActions {
  readonly focusItem: (key: TreeItemKey) => void;
  readonly focusItemAtOffset: (key: TreeItemKey, offset: number) => void;
  readonly onSelect?: ((key: TreeItemKey) => void) | undefined;
  readonly onToggle?: ((key: TreeItemKey) => void) | undefined;
}

export const getFirstItemKey = (
  items: ReadonlyArray<TreeGroup | TreeItem>,
): TreeItemKey | undefined => items[0]?.key;

export const hasChildItems = (item: TreeGroup | TreeItem): item is TreeGroup =>
  'items' in item && item.items.length > 0;

export const getVisibleItems = (
  items: ReadonlyArray<TreeGroup | TreeItem>,
  parentKey?: TreeItemKey,
): readonly VisibleTreeItem[] =>
  items.flatMap((item: TreeGroup | TreeItem): readonly VisibleTreeItem[] => {
    const visibleItem: VisibleTreeItem = { item, parentKey };

    if (hasChildItems(item) && item.expanded !== false) {
      return [visibleItem, ...getVisibleItems(item.items, item.key)];
    }

    return [visibleItem];
  });
