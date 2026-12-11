import { type ReactElement } from 'react';
import { type ArticleProps } from '../core/article-props.js';
import useId from '../core/use-id.js';
import classes from './article.module.scss';
import Heading from './heading.js';

const getTabIndex = (tabbable: boolean | undefined): number => {
  if (tabbable === true) {
    return 0;
  }

  return -1;
};

export default function Article({
  children,
  heading,
  labelledBy: labelledByProp,
  tabbable = false,
}: ArticleProps): ReactElement {
  const headingId: string = useId();

  return (
    <article
      aria-labelledby={labelledByProp ?? headingId}
      className={classes['article']}
      tabIndex={getTabIndex(tabbable)}
    >
      <div aria-hidden="true" className={classes['sun']} />
      <div aria-hidden="true" className={classes['checkerboard']} />
      <div aria-hidden="true" className={classes['triangle']} />
      <div aria-hidden="true" className={classes['squiggle']} />
      <div className={classes['composition']}>
        <div className={classes['kicker']} aria-hidden="true">
          <span>Independent</span>
          <span>№ 01</span>
        </div>
        <Heading id={headingId}>{heading}</Heading>
        <div className={classes['content']}>{children}</div>
      </div>
    </article>
  );
}
