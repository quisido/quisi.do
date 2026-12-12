import { type ReactElement } from 'react';
import { type ApplicationProps } from '../core/application-props.js';
import classes from './application.module.scss';

const getAriaLabel = (
  label: string | undefined,
  labelledBy: string | undefined,
): string | undefined => {
  if (labelledBy === undefined) {
    return label;
  }

  return undefined;
};

export default function Application({
  children,
  describedBy,
  label,
  labelledBy,
  roleDescription,
}: ApplicationProps): ReactElement {
  return (
    <div
      aria-describedby={describedBy}
      aria-label={getAriaLabel(label, labelledBy)}
      aria-labelledby={labelledBy}
      aria-roledescription={roleDescription}
      className={classes['application']}
      role="application"
    >
      <span aria-hidden="true" className={classes['sun']} />
      <span aria-hidden="true" className={classes['stairs']} />
      <span aria-hidden="true" className={classes['scribble']} />
      <span aria-hidden="true" className={classes['sprinkles']} />
      <div className={classes['canvas']}>{children}</div>
      <span aria-hidden="true" className={classes['corner-orbit']} />
    </div>
  );
}
