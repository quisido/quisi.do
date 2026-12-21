import type { MouseEvent, ReactElement } from 'react';
import classes from './combobox.module.scss';

interface ComboboxOptionProps {
  readonly ariaSelected: boolean;
  readonly option: string;
  readonly optionId: string;
  readonly optionIndex: number;
  readonly onOptionClick: (option: string) => void;
  readonly onOptionMouseDown: (event: MouseEvent<HTMLLIElement>) => void;
  readonly onOptionPointerEnter: VoidFunction;
  readonly setOptionRef: (index: number, node: HTMLLIElement | null) => void;
}

export const ComboboxOption = ({
  ariaSelected,
  onOptionClick,
  onOptionMouseDown,
  onOptionPointerEnter,
  option,
  optionId,
  optionIndex,
  setOptionRef,
}: ComboboxOptionProps): ReactElement => (
  <li
    aria-selected={ariaSelected}
    className={classes['option']}
    id={optionId}
    onClick={(): void => {
      onOptionClick(option);
    }}
    onMouseDown={onOptionMouseDown}
    onPointerEnter={onOptionPointerEnter}
    ref={(node: HTMLLIElement | null): void => {
      setOptionRef(optionIndex, node);
    }}
    role="option"
  >
    {option}
  </li>
);

export const ComboboxToggleIcon = (): ReactElement => (
  <svg
    aria-hidden="true"
    focusable="false"
    height="16"
    style={{ forcedColorAdjust: 'auto' }}
    width="18"
  >
    <polygon
      className="arrow"
      fill="currentcolor"
      fillOpacity="0.75"
      points="3,6 15,6 9,14"
      strokeWidth="0"
    />
  </svg>
);
