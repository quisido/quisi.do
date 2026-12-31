import type { ReactElement } from 'react';
import { Route, Routes } from 'react-router';
import CookiePolicy from '../features/cookie-policy.js';
import DataRetentionPolicy from '../features/data-retention-policy.js';
import DesignSystemDemo from '../features/design-system-demo.js';
import Home from '../features/home.js';
import NotFound from '../features/not-found.js';
import PrivacyPolicy from '../features/privacy-policy.js';
import Support from '../features/support.js';
import TermsOfService from '../features/terms-of-service.js';
import Values from '../features/values.js';

export default function App(): ReactElement {
  return (
    <Routes>
      <Route element={<DataRetentionPolicy />} path="/data/" />
      <Route element={<DesignSystemDemo />} path="/design-systems/" />
      <Route element={<CookiePolicy />} path="/cookies/" />
      <Route element={<PrivacyPolicy />} path="/privacy/" />
      <Route element={<Support />} path="/support/" />
      <Route element={<TermsOfService />} path="/tos/" />
      <Route element={<Values />} path="/values/" />
      <Route element={<NotFound />} path="/*" />
      <Route element={<Home />} index />
    </Routes>
  );
}
