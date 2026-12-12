import { type ReactElement } from 'react';
import { type ListItem, type ListProps } from '../core/list-props.js';
import { type CssVars } from './css-vars.js';
import classes from './list.module.scss';

const MARKER_WIDTH = 2;

const getListTag = (ordered: boolean): 'ol' | 'ul' => {
  if (ordered) {
    return 'ol';
  }

  return 'ul';
};

const getMarkerText = (ordered: boolean, index: number): string => {
  if (!ordered) {
    return '';
  }

  return String(index + 1).padStart(MARKER_WIDTH, '0');
};

export default function List({
  items,
  label,
  labelledBy,
  ordered = false,
}: ListProps): ReactElement {
  const Component: 'ol' | 'ul' = getListTag(ordered);

  return (
    <Component
      aria-label={label}
      aria-labelledby={labelledBy}
      className={classes['list']}
      data-ordered={ordered || undefined}
    >
      {items.map(
        (
          { children, key }: Readonly<ListItem>,
          index: number,
        ): ReactElement => {
          const style: CssVars = { '--item-index': index };

          return (
            <li className={classes['list-item']} key={key} style={style}>
              <span aria-hidden="true" className={classes['marker']}>
                {getMarkerText(ordered, index)}
              </span>
              <span className={classes['content']}>{children}</span>
              <span aria-hidden="true" className={classes['confetti']} />
            </li>
          );
        },
      )}
    </Component>
  );
}
