import { type ReactElement } from 'react';
import { type ComplementaryProps } from '../core/complementary-props.js';
import classes from './complementary.module.scss';

export default function Complementary({
  children,
}: ComplementaryProps): ReactElement {
  return (
    <aside className={classes['complementary']}>
      <div aria-hidden="true" className={classes['sun']} />
      <div aria-hidden="true" className={classes['stairs']} />
      <div aria-hidden="true" className={classes['portal']} />
      <div aria-hidden="true" className={classes['confetti']} />
      <div aria-hidden="true" className={classes['scribble']}>
        <i />
        <i />
        <i />
      </div>
      <div className={classes['content']}>{children}</div>
    </aside>
  );
}
