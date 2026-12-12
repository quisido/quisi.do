import { type ReactElement } from 'react';
import { type BannerProps } from '../core/banner-props.js';
import classes from './banner.module.scss';

export default function Banner({ children }: BannerProps): ReactElement {
  return (
    <header className={classes['banner']}>
      <span aria-hidden="true" className={classes['sun']} />
      <span aria-hidden="true" className={classes['loop']} />
      <span aria-hidden="true" className={classes['zigzag']} />
      <span aria-hidden="true" className={classes['triangle']} />
      <span aria-hidden="true" className={classes['checker']} />
      <span aria-hidden="true" className={classes['orbit']} />
      <div className={classes['content']}>{children}</div>
    </header>
  );
}
