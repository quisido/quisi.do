import { describe, expectTypeOf, it } from 'vitest';
import type { FetchTestUtils } from '../../test/utils/fetch.js';
import type { FETCH_TEST_UTILS } from './fetch-test-utils.js';

describe('FETCH_TEST_UTILS', (): void => {
  it('contains every fetch test utility method', (): void => {
    expectTypeOf<(typeof FETCH_TEST_UTILS)[number]>().toEqualTypeOf<
      keyof Omit<FetchTestUtils, 'response'>
    >();
  });
});
