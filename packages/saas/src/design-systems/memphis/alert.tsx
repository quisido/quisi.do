import { type ReactElement } from 'react';
import isDefined from '../../utils/is-defined.js';
import { type AlertProps } from '../core/alert-props.js';
import useAlert from '../core/use-alert.js';
import classes from './alert.module.scss';
import Heading from './heading.js';

const getAlertIcon = (
  icon: string | undefined,
  type: AlertProps['type'],
): string | undefined => {
  if (icon !== undefined) {
    return icon;
  }

  switch (type) {
    case 'error':
    case 'warning': {
      return '!';
    }
    case 'info': {
      return 'i';
    }
    case 'success': {
      return '✓';
    }
  }
};

export default function Alert({
  atomic = true,
  children,
  heading,
  icon: iconProp,
  live = 'assertive',
  type,
}: AlertProps): ReactElement {
  const { descriptionId, headingId, labelledBy } = useAlert();

  const icon: string | undefined = getAlertIcon(iconProp, type);

  return (
    <div
      aria-atomic={atomic}
      aria-describedby={descriptionId}
      aria-labelledby={labelledBy}
      aria-live={live}
      className={classes['alert']}
      data-type={type}
      role="alert"
    >
      <span aria-hidden="true" className={classes['backdrop']} />
      <span aria-hidden="true" className={classes['orbit']} />
      <span aria-hidden="true" className={classes['confetti']} />
      {isDefined(icon) && (
        <span aria-hidden="true" className={classes['icon']}>
          <span className={classes['icon-burst']} aria-hidden="true" />
          <span className={classes['icon-value']}>{icon}</span>
        </span>
      )}
      <div className={classes['content']}>
        <Heading className={classes['heading']} id={headingId}>
          {heading}
        </Heading>
        <div className={classes['description']} id={descriptionId}>
          {children}
        </div>
        <span aria-hidden="true" className={classes['zigzag']} />
      </div>
      <span aria-hidden="true" className={classes['dot-grid']} />
      <span aria-hidden="true" className={classes['bubble']} />
    </div>
  );
}
