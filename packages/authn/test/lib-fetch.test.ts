import { describe, expect, it } from 'vitest';

import { fetch } from '#lib/fetch.js';

describe('#lib/fetch.js', (): void => {
  it('should throw an error for unexpected hosts', async (): Promise<void> => {
    await expect(fetch('https://unexpected.host/pathname')).rejects.toThrow(
      'Unexpected host: unexpected.host',
    );
  });
});
