import { type ReactElement } from 'react';
import { type NoteProps } from '../core/note-props.js';
import classes from './note.module.scss';

export default function Note({ children, id }: NoteProps): ReactElement {
  return (
    <div className={classes['note']} id={id} role="note">
      <span aria-hidden="true" className={classes['sun']} />
      <span aria-hidden="true" className={classes['triangle']} />
      <span aria-hidden="true" className={classes['squiggle']} />
      <span className={classes['content']}>{children}</span>
      <span aria-hidden="true" className={classes['dots']} />
      <span aria-hidden="true" className={classes['spark']}>
        ✦
      </span>
    </div>
  );
}
