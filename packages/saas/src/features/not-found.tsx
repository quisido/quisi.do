import type { ReactElement } from 'react';
import Page from '../app/page.js';
import { Paragraph, Region } from '../components/design-system.js';
import I18n from '../components/i18n.js';

export default function NotFound(): ReactElement {
  return (
    <Page>
      <Region heading={<I18n>Not Found</I18n>}>
        <Paragraph>HTTP status code 404</Paragraph>
      </Region>
    </Page>
  );
}
