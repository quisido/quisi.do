import { describe, expect, it } from 'vitest';
import { toMeta } from './env-spy.js';

describe(toMeta, (): void => {
  it('merges', (): void => {
    expect(
      toMeta(
        { duration: 1, size_after: 2, rows_read: 3, rows_written: 4, last_row_id: 5, changed_db: false, changes: 6 },
        {
          meta: {
            duration: 7,
            size_after: 8,
            rows_read: 9,
            rows_written: 10,
            last_row_id: 11,
            changed_db: true,
            changes: 12,
          },
        },
      ),
    ).toStrictEqual({
      duration: 8,
      size_after: 8,
      rows_read: 12,
      rows_written: 14,
      last_row_id: 11,
      changed_db: true,
      changes: 18,
      served_by_primary: false,
      timings: { sql_duration_ms: 0 },
      total_attempts: 2,
    });
  });
});
