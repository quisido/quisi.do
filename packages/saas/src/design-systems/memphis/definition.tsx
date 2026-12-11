import { type ReactElement } from 'react';
import { type DefinitionProps } from '../core/definition-props.js';
import classes from './definition.module.scss';

export default function Definition({
  children,
  id,
}: DefinitionProps): ReactElement {
  return (
    <dfn className={classes['definition']} id={id} role="definition">
      <span aria-hidden="true" className={classes['orbit']} />
      <span aria-hidden="true" className={classes['spark']} />
      <span className={classes['content']}>{children}</span>
      <span aria-hidden="true" className={classes['confetti']} />
    </dfn>
  );
}
