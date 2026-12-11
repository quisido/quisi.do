import { type ReactElement } from 'react';
import { type TooltipProps } from '../core/tooltip-props.js';
import useTooltip from '../core/use-tooltip.js';
import classes from './tooltip.module.scss';

export default function Tooltip({
  children,
  htmlFor,
}: TooltipProps): ReactElement {
  const id: string = useTooltip(htmlFor);

  return (
    <span className={classes['tooltip']} id={id} role="tooltip">
      <span aria-hidden="true" className={classes['confetti']}>
        <i className={classes['triangle']} />
        <i className={classes['orb']} />
        <i className={classes['bolt']} />
      </span>
      <span className={classes['label']}>{children}</span>
      <span aria-hidden="true" className={classes['dots']} />
    </span>
  );
}
