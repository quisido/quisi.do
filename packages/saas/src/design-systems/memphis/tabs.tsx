import type { ReactElement, RefObject } from 'react';
import { useEffect, useRef, useState } from 'react';
import type { Tab, TabsProps } from '../core/tabs-props.js';
import useTabs from '../core/use-tabs.js';
import classes from './tabs.module.scss';
import type { TabKey } from './tabs-key-nav.js';
import { TabButton, TabPanel } from './tabs-widget.js';

const getSelectedKey = (tabs: readonly Tab[]): TabKey | undefined =>
  tabs.find(({ active }: Tab): boolean => active)?.key ?? tabs.at(0)?.key;

const Decor = (): ReactElement => (
  <>
    <span aria-hidden="true" className={classes['sun']} />
    <span aria-hidden="true" className={classes['triangle']} />
    <span aria-hidden="true" className={classes['dots']} />
  </>
);

interface TabListProps {
  readonly idPrefix: string;
  readonly labelledBy: string;
  readonly onMove: (key: TabKey) => void;
  readonly onSelect: (key: TabKey) => void;
  readonly orientation: 'horizontal' | 'vertical';
  readonly selectedKey: TabKey | undefined;
  readonly tabListRef: RefObject<HTMLDivElement | null>;
  readonly tabs: readonly Tab[];
}

const TabList = ({
  idPrefix,
  labelledBy,
  onMove,
  onSelect,
  orientation,
  selectedKey,
  tabListRef,
  tabs,
}: TabListProps): ReactElement => (
  <div
    aria-labelledby={labelledBy}
    aria-orientation={orientation}
    className={classes['tab-list']}
    ref={tabListRef}
    role="tablist"
  >
    {tabs.map((tab: Tab, index: number): ReactElement => (
      <TabButton
        idPrefix={idPrefix}
        isSelected={tab.key === selectedKey}
        key={tab.key}
        onMove={onMove}
        onSelect={onSelect}
        orientation={orientation}
        tab={tab}
        tabIndex={index}
        tabs={tabs}
      />
    ))}
  </div>
);

interface TabPanelsProps {
  readonly idPrefix: string;
  readonly selectedKey: TabKey | undefined;
  readonly tabs: readonly Tab[];
}

const TabPanels = ({
  idPrefix,
  selectedKey,
  tabs,
}: TabPanelsProps): ReactElement => (
  <>
    {tabs.map((tab: Tab): ReactElement => (
      <TabPanel
        idPrefix={idPrefix}
        isSelected={tab.key === selectedKey}
        key={tab.key}
        tab={tab}
      />
    ))}
  </>
);

export default function Tabs({
  label,
  labelledBy: labelledByProp,
  orientation = 'horizontal',
  tabs,
}: TabsProps): ReactElement {
  const { idPrefix } = useTabs();
  const labelId: string = `${idPrefix}-label`;
  const labelledBy: string = labelledByProp ?? labelId;
  const tabListRef = useRef<HTMLDivElement>(null);
  const [selectedKey, setSelectedKey] = useState<TabKey | undefined>(
    getSelectedKey(tabs),
  );

  useEffect((): void => {
    setSelectedKey(getSelectedKey(tabs));
  }, [tabs]);

  const selectTab = (key: TabKey): void => {
    setSelectedKey(key);
  };

  const moveTab = (key: TabKey): void => {
    selectTab(key);
    const selector: string = `[data-key="${String(key)}"]`;
    tabListRef.current?.querySelector<HTMLElement>(selector)?.focus();
  };

  return (
    <div className={classes['root']}>
      <Decor />
      {label !== undefined && (
        <span className={classes['label']} id={labelId}>
          {label}
        </span>
      )}
      <TabList
        idPrefix={idPrefix}
        labelledBy={labelledBy}
        onMove={moveTab}
        onSelect={selectTab}
        orientation={orientation}
        selectedKey={selectedKey}
        tabListRef={tabListRef}
        tabs={tabs}
      />
      <TabPanels idPrefix={idPrefix} selectedKey={selectedKey} tabs={tabs} />
    </div>
  );
}
