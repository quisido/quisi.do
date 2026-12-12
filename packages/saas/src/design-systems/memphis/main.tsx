import { type ReactElement } from 'react';
import { type MainProps } from '../core/main-props.js';
import classes from './main.module.scss';

export default function Main({ children }: MainProps): ReactElement {
  return (
    <main className={classes['main']}>
      <div aria-hidden="true" className={classes['halo']} />
      <div aria-hidden="true" className={classes['triangle']} />
      <div aria-hidden="true" className={classes['orbit']}>
        <span />
      </div>
      <div aria-hidden="true" className={classes['scribble']} />
      {children}
      <div aria-hidden="true" className={classes['stitches']} />
    </main>
  );
}
