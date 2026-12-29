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
      <Route path="/data/" element={<DataRetentionPolicy />} />
      <Route path="/design-systems/" element={<DesignSystemDemo />} />
      <Route path="/cookies/" element={<CookiePolicy />} />
      <Route path="/privacy/" element={<PrivacyPolicy />} />
      <Route path="/support/" element={<Support />} />
      <Route path="/tos/" element={<TermsOfService />} />
      <Route path="/values/" element={<Values />} />
      <Route path="/*" element={<NotFound />} />
      <Route index element={<Home />} />
    </Routes>
  );
}
