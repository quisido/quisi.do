import { createRequire } from 'node:module';

const REQUIRE: Readonly<NodeJS.Require> = createRequire(import.meta.url);

export function requireResolve(path: string): string {
  return REQUIRE.resolve(path);
}
