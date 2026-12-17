const PATREON_USER_AGENT: string = 'quisido.dev';

function getPatreonUserAgent(env: Env): string {
  return `${PATREON_USER_AGENT} ${env.VERSION}`;
}

export { getPatreonUserAgent, PATREON_USER_AGENT };
