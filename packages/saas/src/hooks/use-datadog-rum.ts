import { datadogRum } from '@datadog/browser-rum';
import { reactPlugin } from '@datadog/browser-rum-react';
import { useEffect, useMemo } from 'react';
import { GITHUB_SHA } from '../constants/github-sha.js';
import type { AuthenticationState } from '../contexts/authentication.js';
import { useAuthentication } from '../contexts/authentication.js';
import validateString from '../utils/validate-string.js';

const APPLICATION_ID: string = validateString(import.meta.env['DD_APPLICATION_ID']);
const CLIENT_TOKEN: string = validateString(import.meta.env['DD_CLIENT_TOKEN']);
const ENV: string = validateString(import.meta.env['DD_ENV']);
const SERVICE: string = validateString(import.meta.env['DD_SERVICE']);
const VERSION: string = GITHUB_SHA ?? 'unknown';

const REACT_PLUGIN = reactPlugin({ router: true });

export default function useDatadogRum(): void {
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
    datadogRum.init({
      applicationId: APPLICATION_ID,
      clientToken: CLIENT_TOKEN,
      env: ENV,
      plugins: [REACT_PLUGIN],
      service: SERVICE,
      sessionReplaySampleRate: 20,
      sessionSampleRate: 100,
      site: 'datadoghq.com',
      trackLongTasks: true,
      trackResources: true,
      trackUserInteractions: true,
      version: VERSION,
    });
  }, []);

  useEffect((): void => {
    if (typeof user === 'undefined') {
      datadogRum.clearUser();
      return;
    }

    datadogRum.setUser(user);
  }, [user]);
}
