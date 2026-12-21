import type { FocusEvent, ReactElement } from 'react';
import type { FeedArticle, FeedProps } from '../core/feed-props.js';
import useFeed from '../core/use-feed.js';
import useId from '../core/use-id.js';
import classes from './feed.module.scss';
import { handleSectionKeyDown } from './feed-key-nav.js';
import Heading from './heading.js';

interface FeedArticleProps {
  readonly onFocus: VoidFunction;
  readonly positionInSet: number;
  readonly setSize?: number | undefined;
}

interface FeedArticlesProps {
  readonly articles: readonly FeedArticle[];
  readonly articlesOffset: number;
  readonly onNearEnd: VoidFunction | undefined;
  readonly onNearStart: VoidFunction | undefined;
  readonly setSize: number;
}

interface FeedControlArticleProps {
  readonly buttonText: string;
  readonly disabled: boolean;
  readonly onClick: VoidFunction;
}

const UNKNOWN_SET_SIZE = -1;
const ARTICLE_NUMBER_WIDTH = 2;
const START_THRESHOLD_INDEX = 1;
const END_THRESHOLD_COUNT = 2;

const FeedArticleComponent = ({
  children,
  describedBy,
  heading,
  labelledBy: labelledByProp,
  onFocus,
  positionInSet,
  setSize,
}: FeedArticle & FeedArticleProps): ReactElement => {
  const headingId: string = useId();

  const handleFocus = (event: FocusEvent<HTMLElement>): void => {
    event.currentTarget.scrollIntoView({ block: 'nearest' });
    onFocus();
  };

  return (
    <article
      aria-describedby={describedBy}
      aria-labelledby={labelledByProp ?? headingId}
      aria-posinset={positionInSet}
      aria-setsize={setSize}
      className={classes['article']}
      onFocus={handleFocus}
      tabIndex={0}
    >
      <span aria-hidden="true" className={classes['article-number']}>
        {String(positionInSet).padStart(ARTICLE_NUMBER_WIDTH, '0')}
      </span>
      <span aria-hidden="true" className={classes['shape']} />
      <div className={classes['article-content']}>
        <Heading id={headingId}>{heading}</Heading>
        <div className={classes['article-body']}>{children}</div>
      </div>
    </article>
  );
};

const FeedArticles = ({
  articles,
  articlesOffset,
  onNearEnd,
  onNearStart,
  setSize,
}: FeedArticlesProps): ReactElement => (
  <>
    {articles.map((article: FeedArticle, index: number): ReactElement => {
      const handleFocus = (): void => {
        if (index <= START_THRESHOLD_INDEX && onNearStart !== undefined) {
          onNearStart();
        }

        if (
          index >= articles.length - END_THRESHOLD_COUNT &&
          onNearEnd !== undefined
        ) {
          onNearEnd();
        }
      };

      return (
        <FeedArticleComponent
          {...article}
          key={article.key}
          onFocus={handleFocus}
          positionInSet={articlesOffset + index + 1}
          setSize={setSize}
        />
      );
    })}
  </>
);

const FeedControlArticle = ({
  buttonText,
  disabled,
  onClick,
}: FeedControlArticleProps): ReactElement => {
  const buttonId: string = useId();

  const handleFocus = (event: FocusEvent<HTMLElement>): void => {
    event.currentTarget.scrollIntoView({ block: 'nearest' });
  };

  return (
    <article
      aria-labelledby={buttonId}
      className={classes['article']}
      onFocus={handleFocus}
      tabIndex={0}
    >
      <span aria-hidden="true" className={classes['control-sun']} />
      <button
        className={classes['load-button']}
        disabled={disabled}
        id={buttonId}
        onClick={onClick}
        type="button"
      >
        <span aria-hidden="true">✦</span>
        {buttonText}
        <span aria-hidden="true">→</span>
      </button>
    </article>
  );
};

export default function Feed({
  articles,
  articlesOffset = 0,
  labelledBy,
  onAppend,
  onPrepend,
  setSize = UNKNOWN_SET_SIZE,
}: FeedProps): ReactElement {
  const feed: ReturnType<typeof useFeed> = useFeed({ onAppend, onPrepend });

  return (
    <>
      {feed.errorMessage !== undefined && (
        <div className={classes['error']} id={feed.errorMessageId} role="alert">
          {feed.errorMessage}
        </div>
      )}
      <section
        aria-busy={feed.busy}
        aria-describedby={feed.errorMessageId}
        aria-labelledby={labelledBy}
        className={classes['feed']}
        onKeyDown={handleSectionKeyDown}
        role="feed"
      >
        {feed.handlePrepend !== undefined && (
          <FeedControlArticle
            buttonText="Prepend articles"
            disabled={feed.prepending}
            onClick={feed.handlePrepend}
          />
        )}
        <FeedArticles
          articles={articles}
          articlesOffset={articlesOffset}
          onNearEnd={feed.handleAppend}
          onNearStart={feed.handlePrepend}
          setSize={setSize}
        />
        {feed.handleAppend !== undefined && (
          <FeedControlArticle
            buttonText="Append articles"
            disabled={feed.appending}
            onClick={feed.handleAppend}
          />
        )}
      </section>
    </>
  );
}
