import { type ReactElement } from 'react';
import { type TermProps } from '../core/term-props.js';
import classes from './term.module.scss';

export default function Term({
  children,
  definitionId,
}: TermProps): ReactElement {
  return (
    <dfn aria-details={definitionId} className={classes['term']} role="term">
      <span aria-hidden="true" className={classes['orbit']} />
      <span aria-hidden="true" className={classes['spark']} />
      <span className={classes['label']}>{children}</span>
    </dfn>
  );
}
