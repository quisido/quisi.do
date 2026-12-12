import { type ReactElement } from 'react';
import { type ButtonProps } from '../core/button-props.js';
import classes from './button.module.scss';

export default function Button({
  children,
  disabled,
  onClick,
}: ButtonProps): ReactElement {
  const handleClick = (): void => {
    onClick();
  };

  return (
    <button
      aria-disabled={disabled}
      className={classes['button']}
      disabled={disabled}
      onClick={handleClick}
      type="button"
    >
      <span aria-hidden="true" className={classes['burst']} />
      <span aria-hidden="true" className={classes['dots']} />
      <span aria-hidden="true" className={classes['shadow']} />
      <span aria-hidden="true" className={classes['slab']} />
      <span className={classes['label']}>{children}</span>
      <span aria-hidden="true" className={classes['circle']} />
      <span aria-hidden="true" className={classes['triangle']} />
      <span aria-hidden="true" className={classes['zigzag']} />
    </button>
  );
}
