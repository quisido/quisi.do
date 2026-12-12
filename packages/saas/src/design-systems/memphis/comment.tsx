import { type ReactElement } from 'react';
import { type CommentProps } from '../core/comment-props.js';
import classes from './comment.module.scss';

export default function Comment({
  children,
  id,
  label,
  level,
  positionInSet,
  setSize,
}: CommentProps): ReactElement {
  return (
    <div
      aria-label={label}
      aria-level={level}
      aria-posinset={positionInSet}
      aria-setsize={setSize}
      className={classes['comment']}
      id={id}
      role="comment"
    >
      <span aria-hidden="true" className={classes['label']}>
        <span className={classes['spark']}>✦</span>
        {label}
      </span>
      <span className={classes['content']}>{children}</span>
      <span aria-hidden="true" className={classes['orbit']} />
      <span aria-hidden="true" className={classes['triangle']} />
      <span aria-hidden="true" className={classes['confetti']} />
    </div>
  );
}
