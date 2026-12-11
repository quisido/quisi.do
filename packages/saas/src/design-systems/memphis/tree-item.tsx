import { type FocusEvent, type KeyboardEvent, type ReactElement } from 'react';
import {
  type TreeGroup,
  type TreeItem,
  type TreeItemKey,
} from '../core/index.js';
import classes from './tree.module.scss';
import {
  hasChildItems,
  type TreeItemActions,
  type VisibleTreeItem,
} from './tree-item-state.js';

interface TreeKeyHandlerContext extends TreeItemActions {
  readonly item: TreeGroup | TreeItem;
  readonly parentKey: TreeItemKey | undefined;
  readonly visibleItems: readonly VisibleTreeItem[];
}

type TreeKeyHandler = (
  event: KeyboardEvent<HTMLDivElement>,
  context: TreeKeyHandlerContext,
) => void;

const getAccessibleName = (item: TreeGroup | TreeItem): string | undefined => {
  const { content, label } = item;
  if (label !== undefined) {
    return label;
  }

  if (typeof content === 'string' || typeof content === 'number') {
    return String(content);
  }

  return undefined;
};

const getExpandedChildItems = (
  item: TreeGroup | TreeItem,
): readonly TreeItem[] | undefined => {
  if (!hasChildItems(item) || item.expanded === false) {
    return undefined;
  }

  return item.items;
};

const getAriaExpanded = (item: TreeGroup | TreeItem): boolean | undefined => {
  if (!hasChildItems(item)) {
    return undefined;
  }

  return item.expanded !== false;
};

const getToggleMark = (item: TreeGroup | TreeItem): string => {
  if (!hasChildItems(item)) {
    return '•';
  }

  if (item.expanded === false) {
    return '▶';
  }

  return '▼';
};

const getTreeItemTabIndex = (
  activeKey: TreeItemKey | undefined,
  itemKey: TreeItemKey,
): number => {
  if (activeKey === itemKey) {
    return 0;
  }

  return -1;
};

const handleSelectKey = (
  event: KeyboardEvent<HTMLDivElement>,
  context: TreeKeyHandlerContext,
): void => {
  event.preventDefault();
  context.onSelect?.(context.item.key);
};

const handleMoveKey = (
  event: KeyboardEvent<HTMLDivElement>,
  context: TreeKeyHandlerContext,
  offset: number,
): void => {
  event.preventDefault();
  context.focusItemAtOffset(context.item.key, offset);
};

const handleArrowLeftKey: TreeKeyHandler = (event, context) => {
  const { item, parentKey } = context;

  if (hasChildItems(item) && item.expanded !== false) {
    event.preventDefault();
    context.onToggle?.(item.key);
    return;
  }

  if (parentKey !== undefined) {
    event.preventDefault();
    context.focusItem(parentKey);
  }
};

const handleArrowRightKey: TreeKeyHandler = (event, context) => {
  const { item } = context;
  if (!hasChildItems(item)) {
    return;
  }

  event.preventDefault();

  if (item.expanded === false) {
    context.onToggle?.(item.key);
    return;
  }

  context.focusItemAtOffset(item.key, 1);
};

const handleHomeKey: TreeKeyHandler = (event, context) => {
  const firstItem: VisibleTreeItem | undefined = context.visibleItems.at(0);

  if (firstItem !== undefined) {
    event.preventDefault();
    context.focusItem(firstItem.item.key);
  }
};

const handleEndKey: TreeKeyHandler = (event, context) => {
  const lastItem: VisibleTreeItem | undefined = context.visibleItems.at(-1);

  if (lastItem !== undefined) {
    event.preventDefault();
    context.focusItem(lastItem.item.key);
  }
};

const KEY_HANDLERS: ReadonlyMap<string, TreeKeyHandler> = new Map([
  [' ', handleSelectKey],
  [
    'ArrowDown',
    (event, context) => {
      handleMoveKey(event, context, 1);
    },
  ],
  ['ArrowLeft', handleArrowLeftKey],
  ['ArrowRight', handleArrowRightKey],
  [
    'ArrowUp',
    (event, context) => {
      handleMoveKey(event, context, -1);
    },
  ],
  ['End', handleEndKey],
  ['Enter', handleSelectKey],
  ['Home', handleHomeKey],
]);

const handleTreeItemKeyDown = (
  event: KeyboardEvent<HTMLDivElement>,
  context: TreeKeyHandlerContext,
): void => {
  event.stopPropagation();

  const handler: TreeKeyHandler | undefined = KEY_HANDLERS.get(event.key);
  if (handler !== undefined) {
    handler(event, context);
  }
};

interface TreeItemDecorProps {
  readonly item: TreeGroup | TreeItem;
}

const TreeItemDecor = ({ item }: TreeItemDecorProps): ReactElement => (
  <>
    <span aria-hidden="true" className={classes['branch']} />
    <span aria-hidden="true" className={classes['toggle']}>
      {getToggleMark(item)}
    </span>
    <span aria-hidden="true" className={classes['orb']}>
      <span className={classes['folder']} />
    </span>
    <span className={classes['label']}>{item.content}</span>
  </>
);

interface TreeItemComponentProps {
  readonly actions: TreeItemActions;
  readonly activeKey: TreeItemKey | undefined;
  readonly item: TreeGroup | TreeItem;
  readonly parentKey: TreeItemKey | undefined;
  readonly visibleItems: readonly VisibleTreeItem[];
}

const TreeItemComponent = ({
  actions,
  activeKey,
  item,
  parentKey,
  visibleItems,
}: TreeItemComponentProps): ReactElement => {
  const childItems = getExpandedChildItems(item);
  return (
    <div
      aria-checked={item.checked}
      aria-expanded={getAriaExpanded(item)}
      aria-label={getAccessibleName(item)}
      aria-selected={item.selected}
      className={classes['item']}
      data-key={String(item.key)}
      key={item.key}
      onFocus={(event: FocusEvent<HTMLDivElement>): void => {
        event.stopPropagation();
        actions.focusItem(item.key);
      }}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>): void => {
        handleTreeItemKeyDown(event, {
          ...actions,
          item,
          parentKey,
          visibleItems,
        });
      }}
      role="treeitem"
      tabIndex={getTreeItemTabIndex(activeKey, item.key)}
    >
      <TreeItemDecor item={item} />
      {childItems !== undefined && (
        <div className={classes['group']} role="group">
          {childItems.map((childItem: TreeItem): ReactElement => (
            <TreeItemComponent
              activeKey={activeKey}
              actions={actions}
              item={childItem}
              key={childItem.key}
              parentKey={item.key}
              visibleItems={visibleItems}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export { TreeItemComponent };
