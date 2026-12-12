import { type ReactElement } from 'react';
import { type LogProps } from '../core/log-props.js';
import classes from './log.module.scss';

export default function Log({
  children,
  live = 'polite',
}: LogProps): ReactElement {
  return (
    <div aria-live={live} className={classes['log']} role="log">
      {children}
    </div>
  );
}
