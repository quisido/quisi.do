import type { ReactElement } from 'react';
import Page from '../app/page.js';
import type { ListItem } from '../components/design-system.js';
import { Heading, Link, List, Paragraph } from '../components/design-system.js';

/**
 * Values are how trust is gained; therefore "earn trust" cannot be a value.
 * For something to be a value, its opposite must also be true. For example: "integrity" is not a value, because no one
 * else's value is "lying"; "move fast and break things" is a value because "go slow and keep the platform online" is
 * also a value.
 * Values are not pitches for the product and should not read like an advertisement.
 */
const VALUES = [
  { description: 'Prioritize customers and charities. Charge at cost.', title: 'Minimize shareholder value.' },
  { description: 'Retire old patterns. Push boundaries.', title: 'Evolve' },
  { description: 'Build modular ecosystems. Move fast and break things.', title: 'Experiment' },
  { description: 'Open source. Visible observability.', title: 'Transparency' },
] as const;

export default function Values(): ReactElement {
  return (
    <Page>
      <Heading>Values</Heading>
      <List
        items={VALUES.map(({ description, title }): ListItem => ({
          children: (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <Heading level={4}>{title}</Heading>
              <span>{description}</span>
            </div>
          ),
          key: title,
        }))}
      />
      <Paragraph>
        `quisi.do` exposes its code, services, infrastructure, deployments, operational dashboards, errors, income, and
        expenses. Trust is not asserted by a <Link href="/privacy/">privacy policy</Link> but earned through
        transparency. If you disagree with a decision, you may fork and rebuild it; everything is already public.
      </Paragraph>
    </Page>
  );
}
