import type { ReactElement } from 'react';
import type { MeterProps } from '../core/meter-props.js';
import useMeter from '../core/use-meter.js';
import type { CssVars } from './css-vars.js';
import classes from './meter.module.scss';

const DEFAULT_MAX = 100;
const PERCENT_SCALE = 100;

function Decor(): ReactElement {
  return (
    <>
      <span aria-hidden className={classes['triangle']} />
      <span aria-hidden className={classes['bolt']} />
      <span aria-hidden className={classes['squiggle']} />
    </>
  );
}

export default function Meter({
  high,
  labelledBy,
  low,
  max = DEFAULT_MAX,
  min = 0,
  optimum,
  value,
}: MeterProps): ReactElement {
  useMeter({ high, low, max, min, optimum, value });

  const percentage: number = ((value - min) / (max - min)) * PERCENT_SCALE;
  const meterStyle: CssVars = { '--meter-value': `${String(percentage)}%` };

  return (
    <span className={classes['root']} style={meterStyle}>
      <Decor />
      <span className={classes['panel']}>
        <span aria-hidden className={classes['ticks']} />
        <span aria-hidden className={classes['low']}>
          LOW
        </span>
        <span className={classes['chamber']}>
          <span aria-hidden className={classes['fill']} />
          <meter
            aria-labelledby={labelledBy}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={value}
            className={classes['meter']}
            high={high}
            low={low}
            max={max}
            min={min}
            optimum={optimum}
            value={value}
          />
        </span>
        <span aria-hidden className={classes['high']}>
          HIGH
        </span>
        <span aria-hidden className={classes['dots']} />
      </span>
      <span aria-hidden className={classes['value']}>
        {value}
      </span>
      <span aria-hidden className={classes['confetti']} />
    </span>
  );
}
