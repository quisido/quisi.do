/* eslint-disable @typescript-eslint/no-unsafe-assignment, functional/no-let -- Object.getPrototypeOf returns `any` */
import { env } from 'cloudflare:workers';
import type { Mock, MockResultIncomplete, MockResultReturn, MockResultThrow } from 'vitest';
import { beforeEach, expect, vi } from 'vitest';

const toCallCount = (count: number, mock: Mock): number => count + mock.mock.calls.length;

const toMeta = (
  {
    duration,
    rows_read,
    rows_written,
    changed_db,
    changes,
    served_by_primary = false,
    timings,
    total_attempts = 1,
  }: D1Meta,
  { meta }: Pick<D1Result, 'meta'>,
): D1Meta => ({
  changed_db: changed_db || meta.changed_db,
  duration: duration + meta.duration,
  size_after: meta.size_after,
  rows_read: rows_read + meta.rows_read,
  rows_written: rows_written + meta.rows_written,
  last_row_id: meta.last_row_id,
  changes: changes + meta.changes,
  served_by_primary: served_by_primary || (meta.served_by_primary ?? false),
  timings: { sql_duration_ms: (timings?.sql_duration_ms ?? 0) + (meta.timings?.sql_duration_ms ?? 0) },
  total_attempts: total_attempts + (meta.total_attempts ?? 1),
});

const d1DatabasePrototype: D1Database = Object.getPrototypeOf(env.AUTHN_DB);
const d1DatabaseSessionPrototype: D1DatabaseSession = Object.getPrototypeOf(env.AUTHN_DB.withSession());
const d1PreparedStatementPrototype: D1PreparedStatement = Object.getPrototypeOf(env.AUTHN_DB.prepare('SELECT 1'));

let d1DatabaseBatch = vi.spyOn(d1DatabasePrototype, 'batch');
let d1DatabaseSessionBatch = vi.spyOn(d1DatabaseSessionPrototype, 'batch');
let d1PreparedStatementAll = vi.spyOn(d1PreparedStatementPrototype, 'all');
let d1PreparedStatementRun = vi.spyOn(d1PreparedStatementPrototype, 'run');

beforeEach((): void => {
  d1DatabaseBatch = vi.spyOn(d1DatabasePrototype, 'batch');
  d1DatabaseSessionBatch = vi.spyOn(d1DatabaseSessionPrototype, 'batch');
  d1PreparedStatementAll = vi.spyOn(d1PreparedStatementPrototype, 'all');
  d1PreparedStatementRun = vi.spyOn(d1PreparedStatementPrototype, 'run');
});

const expectNoQueries = (): void => {
  expect(d1DatabaseBatch).not.toHaveBeenCalled();
  expect(d1DatabaseSessionBatch).not.toHaveBeenCalled();
  expect(d1PreparedStatementAll).not.toHaveBeenCalled();
  expect(d1PreparedStatementRun).not.toHaveBeenCalled();
};

const expectQueryCountToBe = (count: number): void => {
  expect(
    [d1DatabaseBatch, d1DatabaseSessionBatch, d1PreparedStatementAll, d1PreparedStatementRun].reduce(toCallCount, 0),
  ).toBe(count);
};

const isMockResultReturn = (
  result:
    | MockResultIncomplete
    | MockResultReturn<Promise<D1Result>>
    | MockResultReturn<Promise<D1Result[]>>
    | MockResultThrow,
): result is MockResultReturn<Promise<D1Result>> | MockResultReturn<Promise<D1Result[]>> => result.type === 'return';

const toValue = async ({
  value,
}: MockResultReturn<Promise<D1Result>> | MockResultReturn<Promise<D1Result[]>>): Promise<D1Result | D1Result[]> =>
  value;

const toMockResultReturnValue = ({
  mock: { results },
}: Mock<() => Promise<D1Result>> | Mock<(statements: D1PreparedStatement[]) => Promise<D1Result[]>>): ReadonlyArray<
  Promise<D1Result | D1Result[]>
> => results.filter(isMockResultReturn).map(toValue);

const expectQueryMetaToBe = async (expectedMeta: Record<string, unknown>): Promise<void> => {
  const awaitedResults: readonly D1Result[] = (
    await Promise.all(
      [d1DatabaseBatch, d1DatabaseSessionBatch, d1PreparedStatementAll, d1PreparedStatementRun].flatMap(
        toMockResultReturnValue,
      ),
    )
  ).flat();
  expect(
    awaitedResults.reduce(toMeta, {
      duration: 0,
      size_after: 0,
      rows_read: 0,
      rows_written: 0,
      last_row_id: -1,
      changed_db: false,
      changes: 0,
    } satisfies D1Meta),
  ).toStrictEqual({
    changed_db: expect.any(Boolean),
    changes: expect.any(Number),
    duration: expect.any(Number),
    last_row_id: expect.any(Number),
    rows_read: expect.any(Number),
    rows_written: expect.any(Number),
    served_by_primary: expect.any(Boolean),
    size_after: expect.any(Number),
    timings: expect.objectContaining({ sql_duration_ms: expect.any(Number) }),
    total_attempts: expect.any(Number),
    ...expectedMeta,
  });
};

export { expectNoQueries, expectQueryCountToBe, expectQueryMetaToBe, toMeta };
