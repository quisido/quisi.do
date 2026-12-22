import { describe, expectTypeOf, it } from 'vitest';
import type * as ENV_SPY from '../../test/utils/env-spy.js';
import type { ENV_TEST_UTILS } from './env-test-utils.js';

type ActualMethods = Extract<keyof typeof ENV_SPY, `expect${string}`>;
type ExpectedMethods = (typeof ENV_TEST_UTILS)[number];

describe('ENV_TEST_UTILS', (): void => {
  it('contains every env test utility method', (): void => {
    expectTypeOf<ExpectedMethods>().toEqualTypeOf<ActualMethods>();
  });
});
