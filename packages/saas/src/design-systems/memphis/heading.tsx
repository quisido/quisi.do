import { type ReactElement } from 'react';
import isDefined from '../../utils/is-defined.js';
import { type HeadingProps } from '../core/heading-props.js';
import useHeading from '../core/use-heading.js';
import classes from './heading.module.scss';
import isRequiredReactNode from './is-required-react-node.js';

type HeadingElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

type HeadingTag = 'div' | HeadingElement;

const HEADING_TAGS: readonly HeadingTag[] = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
];

export default function Heading({
  children,
  className,
  id,
  level: levelProp,
}: HeadingProps): Readonly<ReactElement> | null {
  const { level, ref } = useHeading<HTMLHeadingElement>({ level: levelProp });

  if (!isRequiredReactNode(children)) {
    return null;
  }

  const Tag: HeadingTag = HEADING_TAGS[(level ?? 0) - 1] ?? 'div';

  return (
    <Tag
      aria-level={level}
      className={[className, classes['heading']].filter(isDefined).join(' ')}
      id={id}
      ref={ref}
      role="heading"
    >
      <span aria-hidden="true" className={classes['orbit']} />
      <span aria-hidden="true" className={classes['sunburst']} />
      <span aria-hidden="true" className={classes['confetti']} />
      <span aria-hidden="true" className={classes['zigzag']} />
      <span className={classes['label']}>{children}</span>
      <span aria-hidden="true" className={classes['squiggle']} />
      <span aria-hidden="true" className={classes['triangle']} />
    </Tag>
  );
}
