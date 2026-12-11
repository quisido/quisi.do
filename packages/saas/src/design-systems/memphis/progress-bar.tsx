import { type ReactElement } from 'react';
import { type ProgressBarProps } from '../core/progress-bar-props.js';
import useProgressBar from '../core/use-progress-bar.js';
import { type CssVars } from './css-vars.js';
import classes from './progress-bar.module.scss';

const DEFAULT_MAX = 100;
const INDETERMINATE_PERCENTAGE = 42;
const PERCENTAGE_MAX = 100;

interface ProgressBarElementProps {
  readonly id: string;
  readonly max: number;
  readonly min: number;
  readonly value: number | undefined;
  readonly valueText: string | undefined;
}

const Machine = ({
  id,
  max,
  min,
  value,
  valueText,
}: ProgressBarElementProps): ReactElement => (
  <span className={classes['machine']}>
    <span aria-hidden className={classes['track']}>
      <span className={classes['fill']} />
      <span className={classes['comet']} />
    </span>
    <progress
      aria-readonly
      aria-valuemax={max}
      aria-valuemin={min}
      aria-valuenow={value}
      aria-valuetext={valueText}
      className={classes['progress-bar']}
      id={id}
      max={max}
      role="progressbar"
      value={value}
    />
  </span>
);

const getPercentage = (
  value: number | undefined,
  min: number,
  max: number,
): number => {
  if (value === undefined) {
    return INDETERMINATE_PERCENTAGE;
  }
  if (max === min) {
    return PERCENTAGE_MAX;
  }
  return Math.min(
    PERCENTAGE_MAX,
    Math.max(0, ((value - min) / (max - min)) * PERCENTAGE_MAX),
  );
};

const getReadout = (
  value: number | undefined,
  valueText: string | undefined,
  percentage: number,
): string => {
  if (valueText !== undefined) {
    return valueText;
  }
  if (value === undefined) {
    return 'IN MOTION';
  }
  return `${String(Math.round(percentage))}%`;
};

export default function ProgressBar({
  busy,
  describes,
  id: idProp,
  label,
  max = DEFAULT_MAX,
  min = 0,
  value,
  valueText,
}: ProgressBarProps): ReactElement {
  const { id } = useProgressBar({
    busy,
    describes,
    id: idProp,
    max,
    min,
    value,
  });

  const percentage: number = getPercentage(value, min, max);
  const rootStyle: CssVars = { '--progress-value': `${String(percentage)}%` };

  return (
    <label
      className={classes['root']}
      data-indeterminate={value === undefined}
      style={rootStyle}
    >
      <span aria-hidden className={classes['orbit']} />
      <span aria-hidden className={classes['triangle']} />
      <span className={classes['heading']}>
        <span className={classes['label']}>{label}</span>
        <span aria-hidden className={classes['readout']}>
          {getReadout(value, valueText, percentage)}
        </span>
      </span>
      <Machine
        id={id}
        max={max}
        min={min}
        value={value}
        valueText={valueText}
      />
      <span aria-hidden className={classes['zigzag']} />
      <span aria-hidden className={classes['dots']} />
    </label>
  );
}
