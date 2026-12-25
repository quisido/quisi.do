import { useEffect } from 'react';
import useForceUpdate from 'use-force-update';
import type { LogRocket as ILogRocket } from '../types/log-rocket.js';
import noop from '../utils/noop.js';

/**
 * When ran server-side, importing `logrocket` results in the error:
 * TypeError: Cannot create property '_interopRequireDefault' on number '0'
 */
const importLogRocket = async (): Promise<Readonly<ILogRocket>> => {
  const { default: logRocket } = await import('logrocket');
  return logRocket;
};

const DEFAULT_LOG_ROCKET: Readonly<ILogRocket> = {
  captureException: noop,
  captureMessage: noop,
  debug: noop,
  error: noop,
  getSessionURL: noop,
  identify: noop,
  info: noop,
  init: noop,
  log: noop,
  navigationComplete: noop,
  reduxMiddleware: noop,
  sessionURL: null,
  startNewSession: noop,
  track: noop,
  version: '0.0.0',
  warn: noop,
};

let LogRocket: Readonly<ILogRocket> = DEFAULT_LOG_ROCKET;

export default function useLogRocket(): Readonly<ILogRocket> {
  const forceUpdate: VoidFunction = useForceUpdate();

  useEffect((): void => {
    if (LogRocket !== DEFAULT_LOG_ROCKET) {
      return;
    }

    const loadLogRocket = async (): Promise<void> => {
      try {
        LogRocket = await importLogRocket();
        forceUpdate();
      } catch {
        // Keep the no-op implementation when LogRocket cannot load.
      }
    };

    void loadLogRocket();
  }, [forceUpdate]);

  return LogRocket;
}
