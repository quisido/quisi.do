export default function mapHashToHref(hash: string): string {
  const { pathname, search } = window.location;
  if (hash.length === 0) {
    return `${pathname}${search}`;
  }

  return `${pathname}${search}#${hash}`;
}
