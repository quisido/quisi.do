import { type ReactElement } from 'react';
import { type TimerProps } from '../core/timer-props.js';
import classes from './timer.module.scss';

export default function Timer({ children }: TimerProps): ReactElement {
  return (
    <div className={classes['timer']} role="timer">
      <span aria-hidden="true" className={classes['orbit']} />
      <span aria-hidden="true" className={classes['sun']} />
      <span aria-hidden="true" className={classes['triangle']} />
      <span aria-hidden="true" className={classes['squiggle']} />
      <span className={classes['frame']}>
        <span aria-hidden="true" className={classes['ticks']} />
        <span className={classes['readout']}>{children}</span>
        <span aria-hidden="true" className={classes['spark']} />
      </span>
      <span aria-hidden="true" className={classes['dots']} />
    </div>
  );
}
