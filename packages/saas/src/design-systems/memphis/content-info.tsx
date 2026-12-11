import { type ReactElement } from 'react';
import { type ContentInfoProps } from '../core/content-info-props.js';
import classes from './content-info.module.scss';

export default function ContentInfo({
  children,
}: ContentInfoProps): ReactElement {
  return (
    <footer className={classes['content-info']}>
      <div aria-hidden="true" className={classes['sunburst']} />
      <div aria-hidden="true" className={classes['checker-orbit']}>
        <span />
      </div>
      <div aria-hidden="true" className={classes['scribble']} />
      <div aria-hidden="true" className={classes['confetti']} />
      <div aria-hidden="true" className={classes['stairs']} />
      <div className={classes['content']}>{children}</div>
    </footer>
  );
}
