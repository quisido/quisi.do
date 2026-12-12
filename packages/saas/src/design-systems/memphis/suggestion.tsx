import { type ReactElement } from 'react';
import { type SuggestionProps } from '../core/suggestion-props.js';
import classes from './suggestion.module.scss';

export default function Suggestion({
  deletion,
  description,
  detailsId,
  insertion,
}: SuggestionProps): ReactElement {
  return (
    <span
      aria-description={description}
      aria-details={detailsId}
      className={classes['suggestion']}
      role="suggestion"
    >
      {insertion !== undefined && <ins role="insertion">{insertion}</ins>}
      {deletion !== undefined && <del role="deletion">{deletion}</del>}
    </span>
  );
}
