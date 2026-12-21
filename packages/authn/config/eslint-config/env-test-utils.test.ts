import { describe, expectTypeOf, it } from 'vitest';
import type * as ENV_SPY from '../../test/utils/env-spy.js';
import type { ENV_TEST_UTILS } from './env-test-utils.js';

describe('ENV_TEST_UTILS', (): void => {
  it('contains every env test utility method', (): void => {
    expectTypeOf<(typeof ENV_TEST_UTILS)[number]>().toEqualTypeOf<Extract<keyof typeof ENV_SPY, `expect${string}`>>();
  });
});
