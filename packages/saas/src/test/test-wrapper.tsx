import type { PropsWithChildren, ReactElement, RefObject } from 'react';
import { useMemo, useRef, useState } from 'react';
import { MemoryRouter } from 'react-router';
import I18nProvider from '../app/i18n-provider.js';
import Notifications from '../app/notifications.js';
import NotificationsProvider from '../app/notifications-provider.js';
import type { AuthenticationState } from '../contexts/authentication.js';
import { AuthenticationProvider } from '../contexts/authentication.js';
import { SessionIdProvider } from '../contexts/session-id.js';
import WindowContext from '../contexts/window.js';
import { LocalStorageWindowContext } from '../modules/use-local-storage/local-storage-window-context.js';
import type Authentication from '../types/authentication.js';

interface TestWrapperProps extends PropsWithChildren {
  readonly authentication?: Authentication | undefined;
  readonly route?: string | undefined;
  readonly sessionId?: string | undefined;
}

const DEFAULT_AUTHENTICATION: Authentication = { id: null };
const DEFAULT_SESSION_ID = 'test-session-id';

export default function TestWrapper({
  authentication = DEFAULT_AUTHENTICATION,
  children,
  route = `${window.location.pathname}${window.location.search}${window.location.hash}`,
  sessionId = DEFAULT_SESSION_ID,
}: Readonly<TestWrapperProps>): ReactElement {
  const asyncEffectRef: RefObject<Promise<void> | undefined> = useRef(undefined);
  const [authenticationData, setAuthenticationData] = useState<Authentication>(authentication);

  const authenticationState = useMemo(
    (): AuthenticationState => ({
      asyncEffectRef,
      data: authenticationData,
      error: undefined,
      initiated: true,
      loading: false,

      request: async (): Promise<void> => {
        // Authentication is provided directly by the test environment.
      },

      reset: (): void => {
        setAuthenticationData(DEFAULT_AUTHENTICATION);
      },

      retry: async (): Promise<void> => {
        // Authentication is provided directly by the test environment.
      },

      set: (data: Authentication): void => {
        setAuthenticationData(data);
      },
    }),
    [asyncEffectRef, authenticationData],
  );

  return (
    <MemoryRouter initialEntries={[route]}>
      <AuthenticationProvider value={authenticationState}>
        <I18nProvider>
          <SessionIdProvider value={sessionId}>
            <LocalStorageWindowContext.Provider value={window}>
              <WindowContext.Provider value={window}>
                <NotificationsProvider>
                  <Notifications />
                  {children}
                </NotificationsProvider>
              </WindowContext.Provider>
            </LocalStorageWindowContext.Provider>
          </SessionIdProvider>
        </I18nProvider>
      </AuthenticationProvider>
    </MemoryRouter>
  );
}
