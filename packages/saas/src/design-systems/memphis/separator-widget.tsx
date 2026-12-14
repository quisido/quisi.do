import type { KeyboardEvent, ReactElement } from 'react';
import type { SeparatorWidgetProps } from '../core/separator-widget-props.js';
import classes from './separator-widget.module.scss';

type Orientation = 'horizontal' | 'vertical';

const DEFAULT_MAX = 100;
const STEP = 1;

const KEY_OFFSETS: ReadonlyMap<string, number> = new Map([
  ['ArrowDown', STEP],
  ['ArrowLeft', -STEP],
  ['ArrowRight', STEP],
  ['ArrowUp', -STEP],
]);

const KEY_ORIENTATIONS: ReadonlyMap<string, Orientation> = new Map([
  ['ArrowDown', 'vertical'],
  ['ArrowLeft', 'horizontal'],
  ['ArrowRight', 'horizontal'],
  ['ArrowUp', 'vertical'],
]);

interface ValueChange {
  readonly disabled: boolean;
  readonly max: number;
  readonly min: number;
  readonly offset: number;
  readonly onChange: ((value: number) => void) | undefined;
  readonly value: number;
}

const assertValueRange = (max: number, min: number, value: number): void => {
  if (value < min) {
    throw new Error(
      `A separator's value cannot be less than its minimum: ${String(
        value,
      )} < ${String(min)}`,
    );
  }

  if (value > max) {
    throw new Error(
      `A separator's value cannot be greater than its maximum: ${String(
        value,
      )} > ${String(max)}`,
    );
  }
};

const changeValue = (change: ValueChange): void => {
  if (change.disabled || change.onChange === undefined) {
    return;
  }

  const nextValue: number = Math.min(
    change.max,
    Math.max(change.min, change.value + change.offset),
  );

  change.onChange(nextValue);
};

const getTabIndex = (disabled: boolean): -1 | 0 => {
  if (disabled) {
    return -1;
  }

  return 0;
};

function Decor(): ReactElement {
  return (
    <>
      <span aria-hidden="true" className={classes['zigzag']} />
      <span aria-hidden="true" className={classes['orb']} />
      <span aria-hidden="true" className={classes['handle']}>
        <span className={classes['handle-dots']} />
      </span>
      <span aria-hidden="true" className={classes['triangle']} />
      <span aria-hidden="true" className={classes['squiggle']} />
    </>
  );
}

export default function SeparatorWidget({
  disabled = false,
  label,
  labelledBy,
  max = DEFAULT_MAX,
  min = 0,
  onChange,
  orientation = 'horizontal',
  value,
  valueText,
}: SeparatorWidgetProps): ReactElement {
  assertValueRange(max, min, value);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    const offset: number | undefined = KEY_OFFSETS.get(event.key);
    const keyOrientation: Orientation | undefined = KEY_ORIENTATIONS.get(
      event.key,
    );

    if (offset === undefined || keyOrientation !== orientation) {
      return;
    }

    event.preventDefault();
    changeValue({ disabled, max, min, offset, onChange, value });
  };

  return (
    <div
      aria-disabled={disabled}
      aria-label={label}
      aria-labelledby={labelledBy}
      aria-orientation={orientation}
      aria-valuemax={max}
      aria-valuemin={min}
      aria-valuenow={value}
      aria-valuetext={valueText}
      className={classes['separator-widget']}
      onKeyDown={handleKeyDown}
      role="separator"
      tabIndex={getTabIndex(disabled)}
    >
      <Decor />
    </div>
  );
}
