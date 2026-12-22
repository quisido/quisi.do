import type { KnipConfiguration } from 'knip';
import { assertType, describe, it } from 'vitest';
import knipConfig from '../knip.config.js';

describe('Knip configuration', (): void => {
  it('should be the correct type', (): void => {
    assertType<KnipConfiguration>(knipConfig);
  });
});
