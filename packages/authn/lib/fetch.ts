import { env } from "cloudflare:workers";

const ALLOWED_HOSTS: ReadonlySet<string> = new Set<string>([
  env.PATREON_OAUTH_HOST,
]);

export async function fetch (
  request: string,
  options: Readonly<RequestInit> = {},
): Promise<Readonly<Response>> {

  const { host } = new URL(request);
  if (!ALLOWED_HOSTS.has(host)) {

    throw new Error(`Unexpected host: ${host}`);

  }

  /**
   * TODO:
   * - allowlist of hosts
   * - deny secrets in body, headers, etc.
   */
  return globalThis.fetch(request, options);

}
