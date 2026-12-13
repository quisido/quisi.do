import { useLayoutEffect, useState } from 'react';
import type { PropsWithChildren, ReactElement } from 'react';
import { SessionIdProvider } from '../contexts/session-id.js';
import getSessionId from '../utils/get-session-id.js';

export default function SessionIdProviderFeature({
  children,
}: Readonly<PropsWithChildren>): ReactElement {
  // States
  const [sessionId, setSessionId] = useState<string>();

  // Effects
  useLayoutEffect((): void => {
    setSessionId(getSessionId);
  }, []);

  return <SessionIdProvider value={sessionId}>{children}</SessionIdProvider>;
}
