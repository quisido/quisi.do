import { type ReactElement } from 'react';
import { type SeparatorProps } from '../core/separator-props.js';
import classes from './separator.module.scss';

export default function Separator({
  orientation,
}: SeparatorProps): ReactElement {
  return (
    <hr
      aria-orientation={orientation}
      className={classes['separator']}
      data-orientation={orientation ?? 'horizontal'}
      role="separator"
    />
  );
}
