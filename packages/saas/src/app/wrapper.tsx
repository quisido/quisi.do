import type { ComponentType, PropsWithChildren, ReactElement } from 'react';
import { Fragment, StrictMode } from 'react';
import withWrappers from '../hocs/with-wrappers/index.js';
import Authentication from './authentication.js';
import DatadogRouter from './datadog-router.js';
import Effects from './effects.js';
import ErrorBoundary from './error-boundary.js';
import I18nProvider from './i18n-provider.js';
import Notifications from './notifications.js';
import NotificationsProvider from './notifications-provider.js';
import PostHog from './posthog.js';
import SessionIdProvider from './session-id-provider.js';
import WindowProvider from './window-provider.js';

const Providers: ComponentType<PropsWithChildren> = withWrappers(
  ErrorBoundary,
  Authentication,
  DatadogRouter,
  I18nProvider,
  NotificationsProvider,
  SessionIdProvider,
  // NewRelic,
  WindowProvider,

  // Consumes `Authentication`.
  PostHog,
)(Fragment);

export default function Wrapper({ children }: Readonly<PropsWithChildren>): ReactElement {
  return (
    <StrictMode>
      <Providers>
        <Effects />
        <Notifications />
        {children}
      </Providers>
    </StrictMode>
  );
}
