import { type Tuple } from '../types/type.js';

const mapResultToResults = ({
  results,
}: Readonly<D1Result<Readonly<Record<string, unknown>>>>): ReadonlyArray<Readonly<Record<string, unknown>>> => results;

export async function queries<N extends number>(
  db: D1Database,
  queryStatements: Tuple<readonly [string, ...(readonly unknown[])], N>,
): Promise<ReadonlyArray<ReadonlyArray<Readonly<Record<string, unknown>>>>> {
  const mapQueryToPreparedStatement = ([queryStr, ...values]: readonly [
    string,
    ...(readonly unknown[]),
  ]): D1PreparedStatement => db.prepare(queryStr).bind(...values);

  const preparedStatements: readonly D1PreparedStatement[] = queryStatements.map(mapQueryToPreparedStatement);
  const results: ReadonlyArray<D1Result<Readonly<Record<string, unknown>>>> = await db.batch([...preparedStatements]);
  return results.map(mapResultToResults);
}
