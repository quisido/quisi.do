import { datadogLogs } from '@datadog/browser-logs';
import { useEffect, useMemo } from 'react';
import { GITHUB_SHA } from '../constants/github-sha.js';
import type { AuthenticationState } from '../contexts/authentication.js';
import { useAuthentication } from '../contexts/authentication.js';
import validateString from '../utils/validate-string.js';

const CLIENT_TOKEN: string = validateString(import.meta.env['DD_CLIENT_TOKEN']);
const ENV: string = validateString(import.meta.env['DD_ENV']);
const SERVICE: string = validateString(import.meta.env['DD_SERVICE']);
const VERSION: string = GITHUB_SHA ?? 'unknown';

export default function useDatadogLogs(): void {
  // Contexts
  const authn: AuthenticationState = useAuthentication();

  // States
  const user = useMemo((): Readonly<{ id: string }> | undefined => {
    if (typeof authn.data === 'undefined') {
      return;
    }

    const { id } = authn.data;
    if (id === null) {
      return;
    }

    return { id: id.toString() };
  }, [authn]);

  // Effects
  useEffect((): void => {
    datadogLogs.init({
      clientToken: CLIENT_TOKEN,
      env: ENV,
      forwardErrorsToLogs: true,
      service: SERVICE,
      sessionSampleRate: 100,
      version: VERSION,
    });
  }, []);

  useEffect((): void => {
    if (typeof user === 'undefined') {
      datadogLogs.clearUser();
      return;
    }

    datadogLogs.setUser(user);
  }, [user]);
}
