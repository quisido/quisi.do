import { type ReactElement } from 'react';
import { type SearchProps } from '../core/search-props.js';
import classes from './search.module.scss';

export default function Search({ children }: SearchProps): ReactElement {
  return (
    <search className={classes['search']} role="search">
      <span aria-hidden="true" className={classes['orbit']} />
      <span aria-hidden="true" className={classes['sun']} />
      <span aria-hidden="true" className={classes['kite']} />
      <span aria-hidden="true" className={classes['squiggle']} />
      <span aria-hidden="true" className={classes['sprinkles']} />
      <span aria-hidden="true" className={classes['lens']} />
      <span className={classes['content']}>{children}</span>
    </search>
  );
}
