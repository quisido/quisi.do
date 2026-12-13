import { useEffect } from 'react';
import type { PropsWithChildren, ReactElement } from 'react';
import { GITHUB_SHA } from '../constants/github-sha.js';
import NewRelic, {
  useNewRelicBrowserAgent,
} from '../modules/react-new-relic/index.js';
import type { BrowserAgent } from '../modules/react-new-relic/index.js';
import validateString from '../utils/validate-string.js';

const LICENSE_KEY: string = validateString(
  import.meta.env['NEW_RELIC_LICENSE_KEY'],
);

export default function QuisidoNewRelic({
  children,
}: Readonly<PropsWithChildren>): ReactElement {
  const browserAgent: BrowserAgent | null = useNewRelicBrowserAgent();

  useEffect((): void => {
    if (browserAgent === null) {
      return;
    }

    browserAgent.setApplicationVersion(GITHUB_SHA ?? null);
  }, [browserAgent]);

  return (
    <NewRelic applicationID="601567753" licenseKey={LICENSE_KEY}>
      {children}
    </NewRelic>
  );
}
