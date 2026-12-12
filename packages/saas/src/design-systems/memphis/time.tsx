import { type ReactElement } from 'react';
import { type TimeProps } from '../core/time-props.js';
import classes from './time.module.scss';

export default function Time({ children }: TimeProps): ReactElement {
  return (
    <time className={classes['time']}>
      <span aria-hidden="true" className={classes['orbit']} />
      <span aria-hidden="true" className={classes['spark']} />
      <span className={classes['value']}>{children}</span>
    </time>
  );
}
