import { type KeyboardEvent, type ReactElement } from 'react';
import { type ScrollbarProps } from '../core/scrollbar-props.js';
import { type CssVars } from './css-vars.js';
import classes from './scrollbar.module.scss';

const DEFAULT_MAX = 100;
const STEP = 1;
const HALF = 0.5;

const KEY_OFFSETS: ReadonlyMap<string, number> = new Map([
  ['ArrowDown', 1],
  ['ArrowLeft', -1],
  ['ArrowRight', 1],
  ['ArrowUp', -1],
]);

const validateValue = (max: number, min: number, value: number): void => {
  if (value < min) {
    throw new Error(
      `A scrollbar's value cannot be less than its minimum: ${String(value)} < ${String(min)}`,
    );
  }

  if (value > max) {
    throw new Error(
      `A scrollbar's value cannot be greater than its maximum: ${String(value)} > ${String(max)}`,
    );
  }
};

const getKeyOffset = (
  eventKey: string,
  orientation: 'horizontal' | 'vertical',
): number | undefined => {
  const offset: number | undefined = KEY_OFFSETS.get(eventKey);
  if (offset === undefined) {
    return undefined;
  }

  if (
    (eventKey === 'ArrowDown' || eventKey === 'ArrowUp') ===
    (orientation === 'vertical')
  ) {
    return offset;
  }

  return undefined;
};

interface ScrollbarKeyHandlerContext {
  readonly disabled: boolean;
  readonly max: number;
  readonly min: number;
  readonly onChange: ((value: number) => void) | undefined;
  readonly orientation: 'horizontal' | 'vertical';
  readonly value: number;
}

const handleScrollbarKeyDown = (
  event: KeyboardEvent<HTMLDivElement>,
  context: ScrollbarKeyHandlerContext,
): void => {
  const offset: number | undefined = getKeyOffset(
    event.key,
    context.orientation,
  );
  if (
    offset === undefined ||
    context.disabled ||
    context.onChange === undefined
  ) {
    return;
  }

  event.preventDefault();
  const nextValue: number = Math.min(
    context.max,
    Math.max(context.min, context.value + offset * STEP),
  );
  context.onChange(nextValue);
};

const getProgress = (max: number, min: number, value: number): number => {
  if (max === min) {
    return 0;
  }

  return (value - min) / (max - min);
};

const getValuePosition = (progress: number): 'end' | 'start' => {
  if (progress < HALF) {
    return 'start';
  }

  return 'end';
};

const getTabIndex = (disabled: boolean): -1 | 0 => {
  if (disabled) {
    return -1;
  }

  return 0;
};

export default function Scrollbar({
  controls,
  disabled = false,
  max = DEFAULT_MAX,
  min = 0,
  onChange,
  orientation = 'vertical',
  value,
  valueText,
}: ScrollbarProps): ReactElement {
  validateValue(max, min, value);

  const progress: number = getProgress(max, min, value);
  const artStyle: CssVars = { '--scroll-progress': progress };

  return (
    <div
      aria-controls={controls}
      aria-disabled={disabled}
      aria-orientation={orientation}
      aria-valuemax={max}
      aria-valuemin={min}
      aria-valuenow={value}
      aria-valuetext={valueText}
      className={classes['scrollbar']}
      data-orientation={orientation}
      data-value-position={getValuePosition(progress)}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>): void => {
        handleScrollbarKeyDown(event, {
          disabled,
          max,
          min,
          onChange,
          orientation,
          value,
        });
      }}
      role="scrollbar"
      style={artStyle}
      tabIndex={getTabIndex(disabled)}
    >
      <span aria-hidden="true" className={classes['track']}>
        <span className={classes['confetti']} />
        <span className={classes['thumb']}>
          <span className={classes['thumb-core']} />
        </span>
      </span>
    </div>
  );
}
