import { type ReactElement } from 'react';
import { type EmphasisProps } from '../core/emphasis-props.js';
import classes from './emphasis.module.scss';

export default function Emphasis({ children }: EmphasisProps): ReactElement {
  return (
    <em className={classes['emphasis']} role="emphasis">
      <span aria-hidden="true" className={classes['shadow']} />
      <span aria-hidden="true" className={classes['ribbon']} />
      <span className={classes['content']}>{children}</span>
      <span aria-hidden="true" className={classes['spark']} />
    </em>
  );
}
