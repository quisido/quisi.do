import { type ReactElement } from 'react';
import { type StrongProps } from '../core/strong-props.js';
import classes from './strong.module.scss';

export default function Strong({ children }: StrongProps): ReactElement {
  return (
    <strong className={classes['strong']} role="strong">
      <span aria-hidden="true" className={classes['burst']} />
      <span aria-hidden="true" className={classes['shadow']} />
      <span className={classes['content']}>{children}</span>
      <span aria-hidden="true" className={classes['confetti']} />
    </strong>
  );
}
