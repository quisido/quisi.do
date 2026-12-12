import type { ReadonlyDeep } from '#lib/readonly-deep.js';

const PATREON_USER_AGENT: string = 'quisido.dev';

function getPatreonUserAgent(env: ReadonlyDeep<Env>): string {
  return `${PATREON_USER_AGENT} ${env.VERSION}`;
}

export { PATREON_USER_AGENT, getPatreonUserAgent };
