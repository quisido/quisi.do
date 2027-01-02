import { createBrowserRouter } from '@datadog/browser-rum-react/react-router';
import type { PropsWithChildren, ReactElement } from 'react';
import { useRef } from 'react';
import type { DataRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';

export default function DatadogRouter({ children }: Readonly<PropsWithChildren>): ReactElement {
  const routerRef = useRef<DataRouter | undefined>(undefined);

  routerRef.current ??= createBrowserRouter([{ path: '*', element: children }]);

  return <RouterProvider router={routerRef.current} />;
}
