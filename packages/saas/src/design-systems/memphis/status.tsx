import { type ReactElement } from 'react';
import { type StatusProps } from '../core/status-props.js';
import classes from './status.module.scss';

export default function Status({
  atomic = true,
  children,
  id,
  live = 'polite',
}: StatusProps): ReactElement {
  return (
    <output
      aria-atomic={atomic}
      aria-live={live}
      className={classes['status']}
      id={id}
      role="status"
    >
      <span aria-hidden="true" className={classes['signal']}>
        <span className={classes['signal-core']} />
      </span>
      <span className={classes['message']}>{children}</span>
      <span aria-hidden="true" className={classes['scribble']} />
      <span aria-hidden="true" className={classes['spark']} />
      <span aria-hidden="true" className={classes['dots']} />
    </output>
  );
}
