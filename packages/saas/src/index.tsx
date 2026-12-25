// eslint-disable-next-line import-x/no-unused-modules
import { StrictMode } from 'react';
import { ContextProviders } from './app/context-providers.js';
import Effects from './app/effects.js';
import Notifications from './app/notifications.js';
import Routes from './app/routes.js';
import { ROOT } from './constants/root.js';

ROOT.render(
  <StrictMode>
    <ContextProviders>
      <Effects />
      <Notifications />
      <Routes />
    </ContextProviders>
  </StrictMode>,
);
