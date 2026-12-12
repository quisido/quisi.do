import { type ReactElement } from 'react';
import { type MarkProps } from '../core/mark-props.js';
import classes from './mark.module.scss';

export default function Mark({
  children,
  describedBy,
}: MarkProps): ReactElement {
  return (
    <mark
      aria-describedby={describedBy}
      className={classes['mark']}
      role="mark"
    >
      {children}
    </mark>
  );
}
