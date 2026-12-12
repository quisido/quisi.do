import { type KeyboardEvent } from 'react';
import { type Tab } from '../core/tabs-props.js';

type TabKey = Tab['key'];

const ACTIVATION_KEYS: ReadonlySet<string> = new Set([' ', 'Enter']);
const HORIZONTAL_KEY_OFFSETS: ReadonlyMap<string, number> = new Map([
  ['ArrowLeft', -1],
  ['ArrowRight', 1],
]);
const VERTICAL_KEY_OFFSETS: ReadonlyMap<string, number> = new Map([
  ['ArrowDown', 1],
  ['ArrowUp', -1],
]);

const getTabAtOffset = (
  index: number,
  offset: number,
  tabs: readonly Tab[],
): Tab | undefined => {
  if (tabs.length === 0) {
    return;
  }

  return tabs.at((index + offset + tabs.length) % tabs.length);
};

const getKeyOffset = (
  eventKey: string,
  orientation: 'horizontal' | 'vertical',
): number | undefined => {
  if (orientation === 'vertical') {
    return VERTICAL_KEY_OFFSETS.get(eventKey);
  }

  return HORIZONTAL_KEY_OFFSETS.get(eventKey);
};

const getEdgeKey = (
  eventKey: string,
  tabs: readonly Tab[],
): TabKey | undefined => {
  if (eventKey === 'Home') {
    return tabs.at(0)?.key;
  }

  if (eventKey === 'End') {
    return tabs.at(-1)?.key;
  }

  return undefined;
};

interface TabKeyHandlerContext {
  readonly index: number;
  readonly key: TabKey;
  readonly onMove: (key: TabKey) => void;
  readonly onSelect: (key: TabKey) => void;
  readonly orientation: 'horizontal' | 'vertical';
  readonly tabs: readonly Tab[];
}

const handleMoveKey = (
  event: KeyboardEvent<HTMLButtonElement>,
  context: TabKeyHandlerContext,
): boolean => {
  const offset: number | undefined = getKeyOffset(
    event.key,
    context.orientation,
  );
  if (offset === undefined) {
    return false;
  }

  event.preventDefault();
  const nextTab: Tab | undefined = getTabAtOffset(
    context.index,
    offset,
    context.tabs,
  );
  if (nextTab !== undefined) {
    context.onMove(nextTab.key);
  }
  return true;
};

const handleActivationKey = (
  event: KeyboardEvent<HTMLButtonElement>,
  context: TabKeyHandlerContext,
): boolean => {
  if (!ACTIVATION_KEYS.has(event.key)) {
    return false;
  }

  event.preventDefault();
  context.onSelect(context.key);
  return true;
};

export const handleTabKeyDown = (
  event: KeyboardEvent<HTMLButtonElement>,
  context: TabKeyHandlerContext,
): void => {
  if (handleMoveKey(event, context) || handleActivationKey(event, context)) {
    return;
  }

  const edgeKey: TabKey | undefined = getEdgeKey(event.key, context.tabs);
  if (edgeKey !== undefined) {
    event.preventDefault();
    context.onMove(edgeKey);
  }
};

export type { TabKey, TabKeyHandlerContext };
