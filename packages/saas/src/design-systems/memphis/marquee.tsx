import { type ReactElement } from 'react';
import { type MarqueeProps } from '../core/marquee-props.js';
import classes from './marquee.module.scss';

export default function Marquee({ children }: MarqueeProps): ReactElement {
  return (
    <div className={classes['marquee']} role="marquee">
      <span aria-hidden="true" className={classes['sun']} />
      <span aria-hidden="true" className={classes['checkerboard']} />
      <span aria-hidden="true" className={classes['triangle']} />
      <span aria-hidden="true" className={classes['squiggle']} />
      <span className={classes['content']}>{children}</span>
      <span aria-hidden="true" className={classes['dots']} />
      <span aria-hidden="true" className={classes['spark']} />
    </div>
  );
}
