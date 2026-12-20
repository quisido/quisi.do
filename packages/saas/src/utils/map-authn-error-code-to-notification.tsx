import { ErrorCode } from '@quisido/authn-shared';
import type { ReactElement } from 'react';
import AlarmExistsMessage from '../components/alarm-exists-message.js';
import CsrfLink from '../components/csrf-link.js';
import I18n from '../components/i18n.js';
import UnknownErrorMessage from '../components/unknown-error-message.js';
import type NotificationHeaderAndMessage from '../types/notification-header-and-message.js';
import {
  AccountInfoUnreadableMessage,
  AccountPairingUnavailableMessage,
  AuthenticationMustOriginateHereMessage,
  AuthenticationServiceOfflineMessage,
} from './authn-error-messages.js';
import { PATREON_NOTIFICATIONS } from './patreon-notifications.js';

const NOTIFICATIONS_BY_ERROR_CODE: Partial<
  Record<ErrorCode, NotificationHeaderAndMessage>
> = {
  [ErrorCode.CSRF]: {
    Header(): ReactElement {
      return <I18n>Cross-site request forgery</I18n>;
    },

    Message(): ReactElement {
      return (
        <I18n>
          The authentication attempt could not be trusted and was rejected.
        </I18n>
      );
    },
  },

  [ErrorCode.InvalidAuthnUserIdsNamespace]: {
    Header(): ReactElement {
      return <I18n>Invalid namespace</I18n>;
    },

    Message: AccountPairingUnavailableMessage,
  },

  [ErrorCode.InvalidCause]: {
    Message(): ReactElement {
      return (
        <>
          <UnknownErrorMessage />
          <AlarmExistsMessage />
        </>
      );
    },
  },

  [ErrorCode.InvalidDatabase]: {
    Header(): ReactElement {
      return <I18n>Invalid database</I18n>;
    },

    Message: AccountInfoUnreadableMessage,
  },

  [ErrorCode.InvalidIsolateEnvironment]: {
    Header(): ReactElement {
      return <I18n>Invalid isolate environment</I18n>;
    },

    Message: AuthenticationServiceOfflineMessage,
  },

  ...PATREON_NOTIFICATIONS,

  [ErrorCode.InvalidUsageDataset]: {
    Header(): ReactElement {
      return <I18n>Invalid dataset</I18n>;
    },

    Message(): ReactElement {
      return (
        <>
          <I18n>Application usage cannot currently be tracked.</I18n>
          <AlarmExistsMessage />
        </>
      );
    },
  },

  [ErrorCode.MissingAuthnUserIdsNamespace]: {
    Header(): ReactElement {
      return <I18n>Missing namespace</I18n>;
    },

    Message: AccountPairingUnavailableMessage,
  },

  [ErrorCode.MissingCookies]: {
    Message(): ReactElement {
      return <I18n>You must enable cookies to authenticate.</I18n>;
    },
  },

  [ErrorCode.MissingDatabase]: {
    Header(): ReactElement {
      return <I18n>Missing database</I18n>;
    },

    Message: AccountInfoUnreadableMessage,
  },

  [ErrorCode.MissingIsolateEnvironment]: {
    Header(): ReactElement {
      return <I18n>Missing isolate environment</I18n>;
    },

    Message: AuthenticationServiceOfflineMessage,
  },

  [ErrorCode.MissingSessionIdCookie]: {
    Header(): ReactElement {
      return <I18n>Missing session ID cookie</I18n>;
    },

    Message(): ReactElement {
      return (
        <>
          Ensure cookies are enabled. To prevent <CsrfLink />, authentication
          requires visiting this website first.
        </>
      );
    },
  },

  [ErrorCode.MissingStateSessionId]: {
    Header(): ReactElement {
      return <I18n>Missing state</I18n>;
    },

    Message: AuthenticationMustOriginateHereMessage,
  },

  [ErrorCode.NonObjectState]: {
    Header(): ReactElement {
      return <I18n>Invalid state</I18n>;
    },

    Message: AuthenticationMustOriginateHereMessage,
  },

  [ErrorCode.NotFound]: {
    Header(): ReactElement {
      return <I18n>Not found</I18n>;
    },

    Message(): ReactElement {
      return <I18n>The URL you requested does not exist.</I18n>;
    },
  },

  [ErrorCode.TooManyRequests]: {
    Header(): ReactElement {
      return <I18n>Too many requests</I18n>;
    },

    Message(): ReactElement {
      return <I18n>Your authentication attempt was throttled.</I18n>;
    },
  },

  [ErrorCode.Unknown]: {
    Message(): ReactElement {
      return (
        <>
          <UnknownErrorMessage />
          <AlarmExistsMessage />
        </>
      );
    },
  },

  [ErrorCode.UnknownCause]: {
    Message(): ReactElement {
      return (
        <>
          <UnknownErrorMessage />
          <AlarmExistsMessage />
        </>
      );
    },
  },
};

export default function mapAuthnErrorCodeToNotification(
  code: ErrorCode,
): NotificationHeaderAndMessage {
  return NOTIFICATIONS_BY_ERROR_CODE[code] ?? { Message: UnknownErrorMessage };
}
