import { identity } from 'fmrs';
import { useEffect } from 'react';
import type { Compulsory } from '../types/compulsory.js';
import type {
  LogRocketOptions,
  LogRocketRequest,
  LogRocketResponse,
} from '../types/log-rocket.js';
import useLogRocket from './use-log-rocket.js';

const BROWSER: Required<Compulsory<LogRocketOptions['browser']>> = {
  urlSanitizer(): string | null {
    return null;
  },
};

const CONSOLE_IS_ENABLED: Required<
  Compulsory<Compulsory<LogRocketOptions['console']>>['isEnabled']
> = { debug: false, error: true, info: true, log: true, warn: true };

const CONSOLE: Required<Compulsory<LogRocketOptions['console']>> = {
  isEnabled: CONSOLE_IS_ENABLED,
  shouldAggregateConsoleErrors: true,
};

const DOM: Omit<Compulsory<LogRocketOptions['dom']>, 'baseHref'> = {
  disableHistoryPatching: false,
  disablePageTitles: false,
  disableVisibleElement: false,
  disableWebAnimations: false,
  hiddenAttributes: [],
  hideSelectors: [],
  imageSanitizer: false,
  inputSanitizer: false,
  isEnabled: true,
  redactSelectors: [],
  shouldLogDroppedStyleDiagnostics: false,
  snapshotEventDelta: 2_500,
  textSanitizer: false,
};

const NETWORK_REQUESTS = new Map<string, LogRocketRequest>();

const OPTIONS: Required<
  Omit<
    LogRocketOptions,
    | 'network'
    | 'release'
    | 'rootHostname'
    | 'serverURL'
    | 'shouldSendData'
    | 'uploadTimeInterval'
  >
> = {
  browser: BROWSER,
  childDomains: [],
  console: CONSOLE,
  cookiePolicy: 'lax',
  disableBusyFramesTracker: false,
  dom: DOM,
  forceCleanStart: false,
  mergeIframes: true,
  parentDomain: null,
  persistUserIdInfo: false,
  shouldAugmentNPS: true,
  shouldCaptureIP: true,
  shouldDebugLog: false,
  shouldDetectExceptions: true,
  shouldParseXHRBlob: true,
};

const defaultResponseSanitizer = (
  _request: Readonly<LogRocketRequest> | undefined,
  response: Readonly<LogRocketResponse>,
): Readonly<LogRocketResponse> => response;

export interface User extends Record<string, number | string> {
  readonly id: string;
}

export interface Props {
  readonly appId: string;
  readonly release?: string | undefined;
  readonly rootHostname?: string | undefined;
  readonly sanitizeRequest?:
    | ((
        request: Readonly<LogRocketRequest>,
      ) => Readonly<LogRocketRequest> | null)
    | undefined;
  readonly sanitizeResponse?:
    | ((
        request: Readonly<LogRocketRequest> | undefined,
        response: Readonly<LogRocketResponse>,
      ) => Readonly<LogRocketResponse> | null)
    | undefined;
  readonly user?: User | undefined;
}

export default function useLogRocketInit({
  appId,
  release = 'dev',
  rootHostname,
  sanitizeRequest = identity,
  sanitizeResponse = defaultResponseSanitizer,
  user,
}: Props): void {
  // Contexts
  const LogRocket = useLogRocket();

  // Effects
  useEffect((): void => {
    const partialOptions: Partial<LogRocketOptions> = {};
    if (typeof rootHostname !== 'undefined') {
      partialOptions.rootHostname = rootHostname;
    }

    LogRocket.init(appId, {
      ...OPTIONS,
      ...partialOptions,
      dom: { ...OPTIONS.dom, baseHref: `${window.location.origin}/` },
      network: {
        isEnabled: true,
        requestSanitizer(
          request: Readonly<LogRocketRequest>,
        ): Readonly<LogRocketRequest> | null {
          NETWORK_REQUESTS.set(request.reqId, request);
          return sanitizeRequest(request);
        },
        responseSanitizer(
          response: Readonly<LogRocketResponse>,
        ): Readonly<LogRocketResponse> | null {
          const request: Readonly<LogRocketRequest> | undefined =
            NETWORK_REQUESTS.get(response.reqId);
          return sanitizeResponse(request, response);
        },
      },
      release,
    });
  }, [
    appId,
    LogRocket,
    release,
    rootHostname,
    sanitizeRequest,
    sanitizeResponse,
  ]);

  useEffect((): void => {
    if (typeof user === 'undefined') {
      return;
    }

    const { id, ...traits } = user;
    LogRocket.identify(id, traits);
  }, [LogRocket, user]);
}
