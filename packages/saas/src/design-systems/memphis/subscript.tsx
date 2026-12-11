import { type ReactElement } from 'react';
import { type SubscriptProps } from '../core/subscript-props.js';
import classes from './subscript.module.scss';

export default function Subscript({ children }: SubscriptProps): ReactElement {
  return (
    <sub className={classes['subscript']} role="subscript">
      <span aria-hidden="true" className={classes['orbit']} />
      <span className={classes['content']}>{children}</span>
      <span aria-hidden="true" className={classes['spark']} />
    </sub>
  );
}
