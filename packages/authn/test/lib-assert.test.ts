import { describe, expect, it } from 'vitest';
import { assert } from '../lib/assert.js';

describe('#lib/assert.js', (): void => {
  it('throws failed assertions', (): void => {
    expect((): void => {
      assert(false, 'Test message');
    }).toThrow('Test message');
  });
});
