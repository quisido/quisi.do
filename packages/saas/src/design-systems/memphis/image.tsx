import { type ReactElement } from 'react';
import { type ImageProps } from '../core/image-props.js';
import classes from './image.module.scss';

export default function Image({
  alt,
  labelledBy,
  src,
}: ImageProps): ReactElement {
  return (
    <span className={classes['composition']}>
      <span aria-hidden="true" className={classes['sunburst']} />
      <span aria-hidden="true" className={classes['checker']} />
      <span aria-hidden="true" className={classes['orbit']} />
      <span aria-hidden="true" className={classes['zigzag']} />
      <span className={classes['frame']}>
        <img
          alt={alt}
          aria-labelledby={labelledBy}
          className={classes['image']}
          role="image"
          src={src}
        />
        <span aria-hidden="true" className={classes['glaze']} />
      </span>
      <span aria-hidden="true" className={classes['confetti']} />
      <span aria-hidden="true" className={classes['triangle']} />
      <span aria-hidden="true" className={classes['squiggle']} />
    </span>
  );
}
