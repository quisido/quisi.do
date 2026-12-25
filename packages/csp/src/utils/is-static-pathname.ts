import { StaticPathname } from '../constants/static-pathname.js';

const PATHNAMES: ReadonlySet<unknown> = new Set<unknown>(Object.values(StaticPathname));

export function isStaticPathname(value: unknown): value is StaticPathname {
  return PATHNAMES.has(value);
}
