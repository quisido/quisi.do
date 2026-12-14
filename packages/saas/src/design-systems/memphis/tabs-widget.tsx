import type { KeyboardEvent, ReactElement } from 'react';
import type { Tab } from '../core/tabs-props.js';
import classes from './tabs.module.scss';
import { handleTabKeyDown } from './tabs-key-nav.js';
import type { TabKey, TabKeyHandlerContext } from './tabs-key-nav.js';

const getTabIndex = (isSelected: boolean): -1 | 0 => {
  if (isSelected) {
    return 0;
  }

  return -1;
};

interface TabButtonProps {
  readonly idPrefix: string;
  readonly isSelected: boolean;
  readonly onMove: (key: TabKey) => void;
  readonly onSelect: (key: TabKey) => void;
  readonly orientation: 'horizontal' | 'vertical';
  readonly tab: Tab;
  readonly tabIndex: number;
  readonly tabs: readonly Tab[];
}

export const TabButton = ({
  idPrefix,
  isSelected,
  onMove,
  onSelect,
  orientation,
  tab,
  tabIndex,
  tabs,
}: TabButtonProps): ReactElement => {
  const { key, label: tabLabel } = tab;

  const keyHandlerContext: TabKeyHandlerContext = {
    index: tabIndex,
    key,
    onMove,
    onSelect,
    orientation,
    tabs,
  };

  return (
    <button
      aria-controls={`${idPrefix}-panel-${String(key)}`}
      aria-selected={isSelected}
      className={classes['tab']}
      data-key={String(key)}
      id={`${idPrefix}-tab-${String(key)}`}
      onClick={(): void => {
        onSelect(key);
      }}
      onKeyDown={(event: KeyboardEvent<HTMLButtonElement>): void => {
        handleTabKeyDown(event, keyHandlerContext);
      }}
      role="tab"
      tabIndex={getTabIndex(isSelected)}
      type="button"
    >
      <span aria-hidden="true" className={classes['tab-spark']} />
      <span className={classes['tab-label']}>{tabLabel}</span>
    </button>
  );
};

interface TabPanelProps {
  readonly idPrefix: string;
  readonly isSelected: boolean;
  readonly tab: Tab;
}

export const TabPanel = ({
  idPrefix,
  isSelected,
  tab,
}: TabPanelProps): ReactElement => {
  const { key, panel } = tab;

  return (
    <div
      aria-labelledby={`${idPrefix}-tab-${String(key)}`}
      className={classes['tab-panel']}
      hidden={!isSelected}
      id={`${idPrefix}-panel-${String(key)}`}
      key={key}
      role="tabpanel"
      tabIndex={getTabIndex(isSelected)}
    >
      <span aria-hidden="true" className={classes['zigzag']} />
      <span aria-hidden="true" className={classes['orb']} />
      <span className={classes['panel-content']}>{panel}</span>
    </div>
  );
};
