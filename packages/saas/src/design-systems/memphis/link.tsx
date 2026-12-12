import {
  type MouseEvent,
  type MouseEventHandler,
  type ReactElement,
} from 'react';
import validateString from '../../utils/validate-string.js';
import { type LinkProps } from '../core/link-props.js';
import classes from './link.module.scss';

const linkClassName: string = validateString(classes['link']);
const textClassName: string = validateString(classes['text']);
const arrowClassName: string = validateString(classes['arrow']);
const confettiClassName: string = validateString(classes['confetti']);

const isExternalHref = (href: string): boolean =>
  href.startsWith('//') || /^https?:\/\//u.test(href);

const getClickHandler = (
  onClick: VoidFunction | undefined,
  preventDefault: boolean,
): MouseEventHandler<HTMLAnchorElement> | undefined => {
  if (onClick === undefined) {
    return undefined;
  }

  return (event: MouseEvent<HTMLAnchorElement>): void => {
    if (preventDefault) {
      event.preventDefault();
    }

    onClick();
  };
};

const getRel = (isExternal: boolean): string | undefined => {
  if (!isExternal) {
    return undefined;
  }

  return 'nofollow noopener noreferrer';
};

const getTarget = (isExternal: boolean): string | undefined => {
  if (!isExternal) {
    return undefined;
  }

  return '_blank';
};

const getClassName = (className: string | undefined): string => {
  if (className === undefined) {
    return linkClassName;
  }

  return `${linkClassName} ${className}`;
};

export default function Link({
  children,
  className,
  href,
  onClick,
  preventDefault = false,
  title,
}: LinkProps): ReactElement {
  const isExternal: boolean = isExternalHref(href);

  return (
    <a
      className={getClassName(className)}
      href={href}
      onClick={getClickHandler(onClick, preventDefault)}
      rel={getRel(isExternal)}
      target={getTarget(isExternal)}
      title={title}
    >
      <span aria-hidden="true" className={confettiClassName} />
      <span className={textClassName}>{children}</span>
      <span aria-hidden="true" className={arrowClassName} />
    </a>
  );
}
