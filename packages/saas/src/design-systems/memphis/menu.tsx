import type { KeyboardEvent, MouseEvent, ReactElement, RefObject } from 'react';
import { useRef, useState } from 'react';
import type { MenuItem, MenuProps } from '../core/menu-props.js';
import classes from './menu.module.scss';

const ACTIVATION_KEYS: ReadonlySet<string> = new Set([' ', 'Enter']);
const KEY_OFFSETS: ReadonlyMap<string, number> = new Map([
  ['ArrowDown', 1],
  ['ArrowUp', -1],
]);
const HORIZONTAL_KEY_OFFSETS: ReadonlyMap<string, number> = new Map([
  ['ArrowLeft', -1],
  ['ArrowRight', 1],
]);

const getKeyOffset = (
  key: string,
  orientation: 'horizontal' | 'vertical',
): number | undefined => {
  if (orientation === 'horizontal') {
    const horizontalOffset: number | undefined =
      HORIZONTAL_KEY_OFFSETS.get(key);
    if (horizontalOffset !== undefined) {
      return horizontalOffset;
    }
  }

  return KEY_OFFSETS.get(key);
};

const getTabIndex = (
  active: boolean,
  disabled: boolean | undefined,
): number => {
  if (active && disabled !== true) {
    return 0;
  }

  return -1;
};

const getNextEnabledKey = (
  enabledItems: readonly MenuItem[],
  key: MenuItem['key'],
  offset: number,
): MenuItem['key'] | undefined => {
  const index: number = enabledItems.findIndex(
    ({ key: itemKey }: MenuItem): boolean => itemKey === key,
  );
  const nextIndex: number =
    (index + offset + enabledItems.length) % enabledItems.length;

  return enabledItems.at(nextIndex)?.key;
};

const activateItem = (
  item: MenuItem,
  onDismiss: VoidFunction | undefined,
): void => {
  if (item.disabled !== true) {
    item.onSelect?.();
    onDismiss?.();
  }
};

const getEdgeKey = (
  eventKey: string,
  firstEnabledKey: MenuItem['key'] | undefined,
  lastEnabledKey: MenuItem['key'] | undefined,
): MenuItem['key'] | undefined => {
  if (eventKey === 'End') {
    return lastEnabledKey;
  }

  if (eventKey === 'Home') {
    return firstEnabledKey;
  }

  return undefined;
};

interface MenuKeyHandlerContext {
  readonly firstEnabledKey: MenuItem['key'] | undefined;
  readonly item: MenuItem;
  readonly lastEnabledKey: MenuItem['key'] | undefined;
  readonly onDismiss: VoidFunction | undefined;
  readonly onFocusKey: (key: MenuItem['key']) => void;
  readonly onFocusRelative: (key: MenuItem['key'], offset: number) => void;
  readonly orientation: 'horizontal' | 'vertical';
}

const handleArrowKey = (
  event: KeyboardEvent<HTMLLIElement>,
  context: MenuKeyHandlerContext,
): boolean => {
  const offset: number | undefined = getKeyOffset(
    event.key,
    context.orientation,
  );
  if (offset === undefined) {
    return false;
  }

  event.preventDefault();
  context.onFocusRelative(context.item.key, offset);
  return true;
};

const handleActivationKey = (
  event: KeyboardEvent<HTMLLIElement>,
  context: MenuKeyHandlerContext,
): boolean => {
  if (ACTIVATION_KEYS.has(event.key)) {
    event.preventDefault();
    activateItem(context.item, context.onDismiss);
    return true;
  }

  if (event.key !== 'Escape') {
    return false;
  }

  event.preventDefault();
  context.onDismiss?.();
  return true;
};

const handleMenuKeyDown = (
  event: KeyboardEvent<HTMLLIElement>,
  context: MenuKeyHandlerContext,
): void => {
  if (handleArrowKey(event, context) || handleActivationKey(event, context)) {
    return;
  }

  const edgeKey: MenuItem['key'] | undefined = getEdgeKey(
    event.key,
    context.firstEnabledKey,
    context.lastEnabledKey,
  );
  if (edgeKey !== undefined) {
    event.preventDefault();
    context.onFocusKey(edgeKey);
  }
};

const SubmenuMark = (): ReactElement => (
  <span aria-hidden="true" className={classes['submenu-mark']}>
    ›
  </span>
);

interface MenuItemComponentProps {
  readonly active: boolean;
  readonly firstEnabledKey: MenuItem['key'] | undefined;
  readonly item: MenuItem;
  readonly lastEnabledKey: MenuItem['key'] | undefined;
  readonly onDismiss: VoidFunction | undefined;
  readonly onFocusKey: (key: MenuItem['key']) => void;
  readonly onFocusRelative: (key: MenuItem['key'], offset: number) => void;
  readonly orientation: 'horizontal' | 'vertical';
}

const MenuItemComponent = ({
  active,
  firstEnabledKey,
  item,
  lastEnabledKey,
  onDismiss,
  onFocusKey,
  onFocusRelative,
  orientation,
}: MenuItemComponentProps): ReactElement => {
  const { children, disabled, items: submenuItems, key } = item;

  const handleClick = (event: MouseEvent<HTMLLIElement>): void => {
    event.preventDefault();
    activateItem(item, onDismiss);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLLIElement>): void => {
    handleMenuKeyDown(event, {
      firstEnabledKey,
      item,
      lastEnabledKey,
      onDismiss,
      onFocusKey,
      onFocusRelative,
      orientation,
    });
  };

  return (
    <li
      aria-disabled={disabled}
      aria-haspopup={submenuItems !== undefined}
      className={classes['menu-item']}
      data-key={String(key)}
      key={key}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="menuitem"
      tabIndex={getTabIndex(active, disabled)}
    >
      <span aria-hidden="true" className={classes['item-mark']} />
      <span className={classes['item-label']}>{children}</span>
      {submenuItems !== undefined && <SubmenuMark />}
    </li>
  );
};

const isItemEnabled = ({ disabled }: MenuItem): boolean => disabled !== true;

const Decor = (): ReactElement => (
  <>
    <span aria-hidden="true" className={classes['sun']} />
    <span aria-hidden="true" className={classes['spark']} />
    <span aria-hidden="true" className={classes['squiggle']} />
  </>
);

interface MenuNavigation {
  readonly activeKey: MenuItem['key'] | undefined;
  readonly enabledItems: readonly MenuItem[];
  readonly focusItem: (key: MenuItem['key']) => void;
  readonly focusRelative: (key: MenuItem['key'], offset: number) => void;
  readonly menuRef: RefObject<HTMLUListElement | null>;
}

const useMenuNavigation = (menuItems: readonly MenuItem[]): MenuNavigation => {
  const enabledItems: readonly MenuItem[] = menuItems.filter(isItemEnabled);
  const [activeKey, setActiveKey] = useState<MenuItem['key'] | undefined>(
    enabledItems.at(0)?.key,
  );
  const menuRef = useRef<HTMLUListElement>(null);

  const focusItem = (key: MenuItem['key']): void => {
    setActiveKey(key);
    const selector: string = `[data-key="${String(key)}"]`;
    menuRef.current?.querySelector<HTMLElement>(selector)?.focus();
  };

  const focusRelative = (key: MenuItem['key'], offset: number): void => {
    const nextKey: MenuItem['key'] | undefined = getNextEnabledKey(
      enabledItems,
      key,
      offset,
    );
    if (nextKey !== undefined) {
      focusItem(nextKey);
    }
  };

  return { activeKey, enabledItems, focusItem, focusRelative, menuRef };
};

export default function Menu({
  items: menuItems,
  onDismiss,
  orientation = 'vertical',
}: MenuProps): ReactElement {
  const { activeKey, enabledItems, focusItem, focusRelative, menuRef } =
    useMenuNavigation(menuItems);

  return (
    <ul
      aria-orientation={orientation}
      className={classes['menu']}
      ref={menuRef}
      role="menu"
    >
      <Decor />
      {menuItems.map((item: MenuItem): ReactElement => (
        <MenuItemComponent
          active={item.key === activeKey}
          firstEnabledKey={enabledItems.at(0)?.key}
          item={item}
          key={item.key}
          lastEnabledKey={enabledItems.at(-1)?.key}
          onDismiss={onDismiss}
          onFocusKey={focusItem}
          onFocusRelative={focusRelative}
          orientation={orientation}
        />
      ))}
    </ul>
  );
}
