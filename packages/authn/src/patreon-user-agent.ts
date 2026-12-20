const PATREON_USER_AGENT: string = 'quisido.dev';

const getPatreonUserAgent = (env: Env): string => `${PATREON_USER_AGENT} ${env.VERSION}`;

export { getPatreonUserAgent, PATREON_USER_AGENT };
