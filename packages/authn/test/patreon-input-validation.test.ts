import { describe, it } from 'vitest';
import { expectNoQueries } from './utils/env-spy.js';
import { expectErrorLog } from './utils/expect-log.js';
import { fetch } from './utils/fetch.js';

import { ErrorCode } from '#lib/error-code.js';

const toPath = (state: unknown): string => {
  const stateStr: string = JSON.stringify(state);
  return `/patreon/?state=${encodeURIComponent(stateStr)}`;
};

describe('Patreon OAuth input validation', (): void => {
  it('rejects missing state', async (): Promise<void> => {
    const { expectErrorRedirect } = await fetch('/patreon/');
    expectNoQueries();
    await expectErrorRedirect(ErrorCode.PatreonStateMissing);
  });

  it('rejects non-JSON state', async (): Promise<void> => {
    const { expectErrorRedirect } = await fetch('/patreon/?state=abc');
    expectNoQueries();
    await expectErrorRedirect(ErrorCode.PatreonStateNonJson);
  });

  it.each([1, false, null, true, [], [{}]])('rejects non-record state %s', async (state: unknown): Promise<void> => {
    const { expectErrorRedirect } = await fetch(toPath(state));
    expectNoQueries();
    await expectErrorRedirect(ErrorCode.PatreonStateNonRecord);
  });

  it('rejects missing return paths', async (): Promise<void> => {
    const { expectErrorRedirect } = await fetch(toPath({ sessionId: crypto.randomUUID() }));
    expectNoQueries();
    await expectErrorRedirect(ErrorCode.PatreonStateReturnPathMissing);
  });

  it('rejects non-string return paths', async (): Promise<void> => {
    const { expectErrorRedirect } = await fetch(toPath({ returnPath: 123, sessionId: crypto.randomUUID() }));
    expectNoQueries();
    await expectErrorRedirect(ErrorCode.PatreonStateReturnPathInvalid);
  });

  it('rejects external return paths', async (): Promise<void> => {
    const returnPath = `https://external.com/${crypto.randomUUID()}/`;
    const { expectErrorRedirect } = await fetch(toPath({ returnPath, sessionId: crypto.randomUUID() }));
    expectNoQueries();
    await expectErrorRedirect(ErrorCode.PatreonStateReturnPathInvalid);
  });

  it('rejects relative return paths', async (): Promise<void> => {
    const returnPath = `${crypto.randomUUID()}/`;
    const { expectErrorRedirect } = await fetch(toPath({ returnPath, sessionId: crypto.randomUUID() }));
    expectNoQueries();
    await expectErrorRedirect(ErrorCode.PatreonStateReturnPathInvalid);
  });

  it.each(['\\', '%00', '%09', '%0A', '%0a', '%0D', '%0d'])(
    'rejects return paths that contain %s',
    async (char: string): Promise<void> => {
      const returnPath = `/${crypto.randomUUID()}/${char}/`;
      const { expectErrorRedirect } = await fetch(toPath({ returnPath, sessionId: crypto.randomUUID() }));
      expectNoQueries();
      await expectErrorRedirect(ErrorCode.PatreonStateReturnPathInvalid);
    },
  );

  it('rejects missing session IDs', async (): Promise<void> => {
    const returnPath = `/${crypto.randomUUID()}/`;
    const { expectErrorRedirect } = await fetch(toPath({ returnPath }));
    expectNoQueries();
    await expectErrorRedirect(ErrorCode.PatreonStateSessionIdMissing, returnPath);
  });

  it('rejects empty session IDs', async (): Promise<void> => {
    const returnPath = `/${crypto.randomUUID()}/`;
    const { expectErrorRedirect } = await fetch(toPath({ returnPath, sessionId: '' }));
    expectNoQueries();
    await expectErrorRedirect(ErrorCode.PatreonStateSessionIdEmpty, returnPath);
  });

  it('rejects non-string session IDs', async (): Promise<void> => {
    const returnPath = `/${crypto.randomUUID()}/`;
    const { expectErrorRedirect } = await fetch(toPath({ returnPath, sessionId: 123 }));
    expectNoQueries();
    await expectErrorRedirect(ErrorCode.PatreonStateSessionIdInvalid, returnPath);
  });

  it('rejects CSRF with no session ID', async (): Promise<void> => {
    const returnPath = `/${crypto.randomUUID()}.html`;
    const { expectErrorRedirect } = await fetch(toPath({ returnPath, sessionId: 'test-session-id' }));
    expectNoQueries();
    await expectErrorRedirect(ErrorCode.PatreonCsrfMissing, returnPath);
  });

  it('rejects CSRF with empty session ID', async (): Promise<void> => {
    const returnPath = `/${crypto.randomUUID()}/`;
    const { expectErrorRedirect } = await fetch(toPath({ returnPath, sessionId: 'test-session-id' }), {
      headers: { Cookie: '__Secure-Session-ID=' },
    });
    expectNoQueries();
    await expectErrorRedirect(ErrorCode.PatreonCsrfMissing, returnPath);
  });

  it('rejects CSRF with invalid session ID', async (): Promise<void> => {
    const returnPath = `/${crypto.randomUUID()}/`;
    const { expectErrorRedirect } = await fetch(toPath({ returnPath, sessionId: crypto.randomUUID() }), {
      headers: { Cookie: '__Secure-Session-ID=invalid-session-id' },
    });
    expectNoQueries();
    await expectErrorRedirect(ErrorCode.PatreonCsrfInvalid, returnPath);
  });

  it('requires a `code` search param', async (): Promise<void> => {
    const returnPath = `/${crypto.randomUUID()}/`;
    const sessionId: string = crypto.randomUUID();
    const { expectErrorRedirect } = await fetch(toPath({ returnPath, sessionId }), {
      headers: { Cookie: `__Secure-Session-ID=${sessionId}` },
    });
    expectNoQueries();
    await expectErrorRedirect(ErrorCode.PatreonCodeMissing, returnPath);
  });

  it('handles error responses', async (): Promise<void> => {
    const { expectErrorRedirect } = await fetch(`/patreon/?error=${encodeURIComponent("I'm an error")}`);
    expectNoQueries();
    expectErrorLog({ code: ErrorCode.PatreonOAuthError, error: "I'm an error" });
    await expectErrorRedirect(ErrorCode.PatreonOAuthError);
  });
});
