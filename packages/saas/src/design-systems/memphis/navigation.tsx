import { type ReactElement } from 'react';
import { type NavigationProps } from '../core/navigation-props.js';
import classes from './navigation.module.scss';

export default function Navigation({
  children,
  label,
}: NavigationProps): ReactElement {
  return (
    <nav aria-label={label} className={classes['navigation']}>
      <span aria-hidden="true" className={classes['portal']} />
      <span aria-hidden="true" className={classes['confetti']} />
      <span aria-hidden="true" className={classes['squiggle']} />
      <span className={classes['links']}>{children}</span>
    </nav>
  );
}
