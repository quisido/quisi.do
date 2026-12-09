import { type ReactElement } from 'react';
import isDefined from '../../utils/is-defined.js';
import { type HeadingProps } from '../core/heading-props.js';
import useHeading from '../core/use-heading.js';
import classes from './heading.module.scss';
import isRequiredReactNode from './is-required-react-node.js';

/** The elements which render each supported heading level, in order. */
const HEADING_COMPONENTS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const;

type HeadingComponent = (typeof HEADING_COMPONENTS)[number];

/**
 * A heading is a heading for a section of the page.
 * To ensure headings are organized into a logical outline, use the `level`
 * prop to indicate the proper nesting level.
 * @see {@link https://w3c.github.io/aria/#heading | WAI-ARIA `heading` role}
 */
export default function Heading({
  children,
  className,
  id,
  level: levelProp,
}: HeadingProps): ReactElement | null {
  const { level, ref } = useHeading<HTMLHeadingElement>({ level: levelProp });

  /**
   * If there is no heading, render nothing. This utility condition is easier
   * than conditionally rendering headings, `{ heading && <Heading /> }`.
   */
  if (!isRequiredReactNode(children)) {
    return null;
  }

  const Component = ((): 'div' | HeadingComponent => {
    if (level === undefined || level < 1) {
      return 'div';
    }

    // Levels beyond the supported headings have no element of their own.
    return HEADING_COMPONENTS.at(level - 1) ?? 'div';
  })();

  return (
    <Component
      aria-level={level}
      className={[className, classes['heading']].filter(isDefined).join(' ')}
      id={id}
      ref={ref}
      role="heading"
    >
      {children}
    </Component>
  );
}
