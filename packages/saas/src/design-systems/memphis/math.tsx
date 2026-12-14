import { createElement } from 'react';
import type { ReactElement } from 'react';
import type { MathProps } from '../core/math-props.js';
import classes from './math.module.scss';

export default function MathExpression({
  children,
  label,
  labelledBy,
}: MathProps): ReactElement {
  return createElement(
    'math',
    {
      'aria-label': label,
      'aria-labelledby': labelledBy,
      className: classes['math'],
      role: 'math',
    },
    children,
  );
}
