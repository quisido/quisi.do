import type { PropsWithChildren, ReactElement } from 'react';
import { FocusScope } from 'react-aria';
import ErrorBoundary from './error-boundary.js';

export default function RenderWrapper({ children }: Readonly<PropsWithChildren>): ReactElement {
  return (
    <ErrorBoundary>
      <FocusScope contain>{children}</FocusScope>
    </ErrorBoundary>
  );
}
