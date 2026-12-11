import { type ReactElement } from 'react';
import { type SuperscriptProps } from '../core/superscript-props.js';
import classes from './superscript.module.scss';

export default function Superscript({
  children,
}: SuperscriptProps): ReactElement {
  return (
    <sup className={classes['superscript']} role="superscript">
      <span aria-hidden="true" className={classes['orbit']} />
      <span aria-hidden="true" className={classes['zigzag']} />
      <span className={classes['content']}>{children}</span>
    </sup>
  );
}
