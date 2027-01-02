import { render, screen } from '@testing-library/react';
import type { PropsWithChildren, ReactElement } from 'react';
import { describe, expect, it } from 'vitest';
import TestWrapper from '../test/test-wrapper.js';
import App from './app.js';

describe(App, (): void => {
  it('renders the home page inside the shared page shell', (): void => {
    render(<App />, { wrapper: TestWrapper });

    expect(screen.getByRole('heading', { name: 'About' })).toBeDefined();
    expect(screen.getByRole('link', { name: 'quisi.do' })).toBeDefined();
    expect(screen.getByRole('contentinfo')).toBeDefined();
  });

  it('selects the page for the current route', (): void => {
    const RouteWrapper = ({ children }: Readonly<PropsWithChildren>): ReactElement => (
      <TestWrapper route="/privacy/">{children}</TestWrapper>
    );

    render(<App />, { wrapper: RouteWrapper });

    expect(screen.getByRole('heading', { name: 'Privacy policy' })).toBeDefined();
  });
});
