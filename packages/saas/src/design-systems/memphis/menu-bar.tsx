import { type ReactElement } from 'react';
import { type MenuBarProps } from '../core/menu-bar-props.js';
import classes from './menu-bar.module.scss';

export default function MenuBar({
  children,
  orientation = 'horizontal',
}: MenuBarProps): ReactElement {
  return (
    <div
      aria-orientation={orientation}
      className={classes['menu-bar']}
      role="menubar"
    >
      <span aria-hidden="true" className={classes['confetti']}>
        <span className={classes['dot']} />
        <span className={classes['triangle']} />
        <span className={classes['zigzag']} />
      </span>
      <span className={classes['content']}>{children}</span>
      <span aria-hidden="true" className={classes['orbit']} />
    </div>
  );
}
