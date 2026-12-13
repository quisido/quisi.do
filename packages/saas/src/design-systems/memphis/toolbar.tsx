import type { ReactElement } from 'react';
import type { ToolbarProps } from '../core/toolbar-props.js';
import classes from './toolbar.module.scss';

export default function Toolbar({
  children,
  label,
  labelledBy,
  orientation = 'horizontal',
}: Readonly<ToolbarProps>): ReactElement {
  return (
    <div
      aria-label={label}
      aria-labelledby={labelledBy}
      aria-orientation={orientation}
      className={classes['toolbar']}
      role="toolbar"
    >
      <span aria-hidden="true" className={classes['sun']} />
      <span aria-hidden="true" className={classes['confetti']} />
      <span aria-hidden="true" className={classes['squiggle']} />
      <div className={classes['controls']}>{children}</div>
      <span aria-hidden="true" className={classes['orb']} />
      <span aria-hidden="true" className={classes['triangle']} />
    </div>
  );
}
