import { mapObjectToEntries, sortEntriesByKey, toString } from 'fmrs';

export default function mapDimensionsToFingerprints(
  dimensions: Record<string, unknown>,
): readonly string[] {
  const fingerprints: string[] = [];

  const entries: Array<[string, unknown]> = mapObjectToEntries(dimensions);
  entries.sort(sortEntriesByKey);
  for (const [key, value] of entries) {
    fingerprints.push(key);
    fingerprints.push(toString(value));
  }

  return fingerprints;
}
