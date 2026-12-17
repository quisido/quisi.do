import type { Config } from 'prettier';
import { assertType, describe, it } from 'vitest';
import prettierConfig from '../prettier.config.js';

describe('Prettier configuration', (): void => {
  it('should be the correct type', (): void => {
    assertType<Config>(prettierConfig);
  });
});
