import { render, screen } from '@testing-library/react';
import { Route, Routes } from 'react-router';
import { describe, expect, it } from 'vitest';
import DatadogRouter from './datadog-router.js';

describe(DatadogRouter, (): void => {
  it('renders its children', (): void => {
    render(
      <DatadogRouter>
        <div>router child</div>
      </DatadogRouter>,
    );

    expect(screen.getByText('router child')).toBeDefined();
  });

  it('renders declarative routes nested inside the data router', (): void => {
    render(
      <DatadogRouter>
        <Routes location="/privacy/">
          <Route element={<span>privacy policy</span>} path="/privacy/" />
        </Routes>
      </DatadogRouter>,
    );

    expect(screen.getByText('privacy policy')).toBeDefined();
  });
});
