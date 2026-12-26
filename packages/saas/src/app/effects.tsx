import useDatadogLogs from '../hooks/use-datadog-logs.js';
import useDatadogRum from '../hooks/use-datadog-rum.js';
import useGoogleAnalytics from '../hooks/use-google-analytics.js';
import useHtmlColorSchemeEffect from '../hooks/use-html-color-scheme-effect.js';
import useLogRocketInit from '../hooks/use-log-rocket-init-impl.js';
import useSentry from '../hooks/use-sentry.js';

export default function Effects(): null {
  useDatadogLogs();
  useDatadogRum();
  useGoogleAnalytics();
  useHtmlColorSchemeEffect();
  useLogRocketInit();
  useSentry();

  return null;
}
