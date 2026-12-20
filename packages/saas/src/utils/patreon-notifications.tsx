import { ErrorCode } from '@quisido/authn-shared';
import type { ReactElement } from 'react';
import AlarmExistsMessage from '../components/alarm-exists-message.js';
import I18n from '../components/i18n.js';
import MisconfiguredPatreonClientMessage from '../components/misconfigured-patreon-client-message.js';
import UnknownErrorMessage from '../components/unknown-error-message.js';
import type NotificationHeaderAndMessage from '../types/notification-header-and-message.js';
import {
  PatreonAccessTokenRefusedMessage,
  PatreonAccountInfoUnavailableMessage,
} from './authn-error-messages.js';

export const PATREON_NOTIFICATIONS: Partial<
  Record<ErrorCode, NotificationHeaderAndMessage>
> = {
  [ErrorCode.InvalidPatreonClientId]: {
    Header(): ReactElement {
      return <I18n>Invalid client ID</I18n>;
    },

    Message(): ReactElement {
      return (
        <>
          <I18n>Patreon rejected the authentication attempt.</I18n>
          <AlarmExistsMessage />
        </>
      );
    },
  },

  [ErrorCode.InvalidPatreonGrantCode]: {
    Header(): ReactElement {
      return <I18n>Invalid grant code</I18n>;
    },

    Message(): ReactElement {
      return <I18n>Patreon rejected the authentication attempt.</I18n>;
    },
  },

  [ErrorCode.InvalidPatreonIdentityData]: {
    Header(): ReactElement {
      return <I18n>Invalid identity data</I18n>;
    },

    Message: PatreonAccountInfoUnavailableMessage,
  },

  [ErrorCode.InvalidPatreonOAuthClientId]: {
    Header(): ReactElement {
      return <I18n>Invalid client ID</I18n>;
    },
    Message: MisconfiguredPatreonClientMessage,
  },

  [ErrorCode.InvalidPatreonOAuthClientSecret]: {
    Header(): ReactElement {
      return <I18n>Invalid client secret</I18n>;
    },
    Message: MisconfiguredPatreonClientMessage,
  },

  [ErrorCode.InvalidPatreonOAuthHost]: {
    Header(): ReactElement {
      return <I18n>Invalid host</I18n>;
    },
    Message: MisconfiguredPatreonClientMessage,
  },

  [ErrorCode.InvalidPatreonOAuthRedirectUri]: {
    Header(): ReactElement {
      return <I18n>Invalid redirect URI</I18n>;
    },
    Message: MisconfiguredPatreonClientMessage,
  },

  [ErrorCode.InvalidPatreonTokenErrorResponse]: {
    Header(): ReactElement {
      return <I18n>Invalid response</I18n>;
    },

    Message: PatreonAccessTokenRefusedMessage,
  },

  [ErrorCode.InvalidPatreonTokenErrorResponseBody]: {
    Header(): ReactElement {
      return <I18n>Invalid response</I18n>;
    },

    Message: PatreonAccessTokenRefusedMessage,
  },

  [ErrorCode.MissingPatreonAccessToken]: {
    Header(): ReactElement {
      return <I18n>Missing access token</I18n>;
    },

    Message(): ReactElement {
      return (
        <>
          <I18n>Patreon did not provide an access token.</I18n>
          <AlarmExistsMessage />
        </>
      );
    },
  },

  [ErrorCode.MissingPatreonIdentityData]: {
    Header(): ReactElement {
      return <I18n>Missing identity data</I18n>;
    },

    Message: PatreonAccountInfoUnavailableMessage,
  },

  [ErrorCode.MissingPatreonIdentityId]: {
    Header(): ReactElement {
      return <I18n>Missing ID</I18n>;
    },

    Message(): ReactElement {
      return (
        <>
          <I18n>Patreon did not provide your ID.</I18n>
          <AlarmExistsMessage />
        </>
      );
    },
  },

  [ErrorCode.MissingPatreonOAuthClientSecret]: {
    Header(): ReactElement {
      return <I18n>Missing client secret</I18n>;
    },
    Message: MisconfiguredPatreonClientMessage,
  },

  [ErrorCode.MissingPatreonRequestCode]: {
    Header(): ReactElement {
      return <I18n>Missing code</I18n>;
    },

    Message(): ReactElement {
      return <I18n>Your authentication request lacked a code.</I18n>;
    },
  },

  [ErrorCode.MissingPatreonTokenErrorResponseCode]: {
    Header: UnknownErrorMessage,

    Message: PatreonAccessTokenRefusedMessage,
  },

  [ErrorCode.MissingPatreonTokenErrorResponseBody]: {
    Header: UnknownErrorMessage,

    Message: PatreonAccessTokenRefusedMessage,
  },
};
