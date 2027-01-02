import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import noop from '../utils/noop.js';
import ErrorBoundary from './error-boundary.js';

const Throw = (): never => {
  throw new Error('Test error.');
};

describe(ErrorBoundary, (): void => {
  it('renders its children', (): void => {
    render(
      <ErrorBoundary>
        <div>boundary child</div>
      </ErrorBoundary>,
      { onCaughtError: noop, onRecoverableError: noop },
    );

    expect(screen.getByText('boundary child')).toBeDefined();
  });

  it('renders a fallback message when a descendant throws', (): void => {
    render(
      <ErrorBoundary>
        <Throw />
      </ErrorBoundary>,
      { onCaughtError: noop, onRecoverableError: noop },
    );

    expect(screen.getByRole('heading', { name: 'Something went wrong.' })).toBeDefined();
    expect(screen.getByText('Test error.')).toBeDefined();
  });
});
