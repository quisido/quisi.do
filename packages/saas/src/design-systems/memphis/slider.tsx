import type { ChangeEvent, ReactElement } from 'react';
import type { SliderProps } from '../core/slider-props.js';
import type { CssVars } from './css-vars.js';
import classes from './slider.module.scss';

const DEFAULT_MAX = 100;
const PERCENT_FULL = 100;

const clampPercent = (percent: number): number =>
  Math.min(PERCENT_FULL, Math.max(0, percent));

const getProgress = (max: number, min: number, value: number): number => {
  const range: number = max - min;
  if (range === 0) {
    return 0;
  }

  return clampPercent(((value - min) / range) * PERCENT_FULL);
};

interface SliderInputProps {
  readonly handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
  readonly max: number;
  readonly min: number;
  readonly orientation: 'horizontal' | 'vertical';
  readonly value: number;
}

const SliderInput = ({
  handleChange,
  max,
  min,
  orientation,
  value,
}: SliderInputProps): ReactElement => (
  <input
    aria-orientation={orientation}
    aria-valuemax={max}
    aria-valuemin={min}
    aria-valuenow={value}
    className={classes['slider']}
    max={max}
    min={min}
    onChange={handleChange}
    role="slider"
    type="range"
    value={value}
  />
);

function Decor(): ReactElement {
  return (
    <>
      <span aria-hidden="true" className={classes['piano']} />
      <span aria-hidden="true" className={classes['sun']} />
      <span aria-hidden="true" className={classes['triangle']} />
    </>
  );
}

export default function Slider({
  label,
  max = DEFAULT_MAX,
  min = 0,
  onChange,
  orientation = 'horizontal',
  value,
}: SliderProps): ReactElement {
  const sliderStyle: CssVars = {
    '--slider-progress': `${String(getProgress(max, min, value))}%`,
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const nextValue: number = parseFloat(event.currentTarget.value);
    if (isNaN(nextValue)) {
      return;
    }

    onChange(nextValue);
  };

  return (
    <label
      className={classes['root']}
      data-orientation={orientation}
      style={sliderStyle}
    >
      <Decor />
      <span className={classes['header']}>
        <span className={classes['label']}>{label}</span>
        <span aria-hidden="true" className={classes['value']}>
          {value}
        </span>
      </span>
      <span className={classes['stage']}>
        <span aria-hidden="true" className={classes['squiggle']} />
        <SliderInput
          handleChange={handleChange}
          max={max}
          min={min}
          orientation={orientation}
          value={value}
        />
        <span aria-hidden="true" className={classes['ticks']} />
      </span>
      <span aria-hidden="true" className={classes['checker']} />
    </label>
  );
}
