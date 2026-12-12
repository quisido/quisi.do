import { type KeyboardEvent } from 'react';
import { FOCUSABLE_SELECTORS } from '../core/focusable-selectors.js';

const FOCUSABLE_SELECTOR: string = [...FOCUSABLE_SELECTORS].join(', ');

interface FeedKeyDownContext {
  readonly articleElement: HTMLElement;
  readonly articleElements: readonly HTMLElement[];
  readonly feed: HTMLElement;
}

const getFeedBoundaryIndex = (
  feedElementIndexes: readonly number[],
  direction: 'after' | 'before',
): number | undefined => {
  if (direction === 'before') {
    return feedElementIndexes.at(0);
  }

  return feedElementIndexes.at(-1);
};

const getFeedDirectionOffset = (direction: 'after' | 'before'): number => {
  if (direction === 'before') {
    return -1;
  }

  return 1;
};

const focusOutsideFeed = (
  feed: HTMLElement,
  direction: 'after' | 'before',
): void => {
  const focusableElements: readonly HTMLElement[] = Array.from(
    document.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  );
  const feedElementIndexes: readonly number[] = focusableElements.flatMap(
    (element: HTMLElement, index: number): readonly number[] => {
      if (feed.contains(element)) {
        return [index];
      }

      return [];
    },
  );
  const boundaryIndex: number | undefined = getFeedBoundaryIndex(
    feedElementIndexes,
    direction,
  );

  if (boundaryIndex === undefined) {
    return;
  }

  const offset: number = getFeedDirectionOffset(direction);
  focusableElements[boundaryIndex + offset]?.focus();
};

const focusAdjacentArticle = (
  context: FeedKeyDownContext,
  offset: number,
): void => {
  const targetIndex: number =
    context.articleElements.indexOf(context.articleElement) + offset;
  const targetArticle: HTMLElement | undefined = context.articleElements.find(
    (_candidate: HTMLElement, index: number): boolean => index === targetIndex,
  );
  targetArticle?.focus();
};

const handleControlKeys = (
  event: KeyboardEvent<HTMLElement>,
  feed: HTMLElement,
): boolean => {
  if (event.ctrlKey && event.key === 'Home') {
    event.preventDefault();
    focusOutsideFeed(feed, 'before');
    return true;
  }

  if (event.ctrlKey && event.key === 'End') {
    event.preventDefault();
    focusOutsideFeed(feed, 'after');
    return true;
  }

  return false;
};

const handlePageKeys = (
  event: KeyboardEvent<HTMLElement>,
  context: FeedKeyDownContext,
): void => {
  if (event.key === 'PageUp') {
    event.preventDefault();
    focusAdjacentArticle(context, -1);
    return;
  }

  if (event.key === 'PageDown') {
    event.preventDefault();
    focusAdjacentArticle(context, 1);
  }
};

const handleFeedKeyDown = (
  event: KeyboardEvent<HTMLElement>,
  context: FeedKeyDownContext,
): void => {
  if (handleControlKeys(event, context.feed)) {
    return;
  }

  handlePageKeys(event, context);
};

export const handleSectionKeyDown = (
  event: KeyboardEvent<HTMLElement>,
): void => {
  if (!(event.target instanceof HTMLElement)) {
    return;
  }

  const eventTarget: HTMLElement = event.target;
  const feed: HTMLElement = event.currentTarget;
  const articleElements: readonly HTMLElement[] = Array.from(
    feed.querySelectorAll<HTMLElement>(':scope > article'),
  );
  const articleElement: HTMLElement | undefined = articleElements.find(
    (candidate: HTMLElement): boolean => candidate.contains(eventTarget),
  );

  if (articleElement === undefined) {
    return;
  }

  handleFeedKeyDown(event, { articleElement, articleElements, feed });
};
