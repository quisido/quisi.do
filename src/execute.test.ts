import { describe, expect, it } from 'vitest';
import { execute } from './execute.js';

describe(execute, (): void => {
  it('throws', async (): Promise<void> => {
    await expect(async (): Promise<string> => execute('exit', '1')).rejects.toThrow(
      'Command `exit 1` exited unsuccessfully: spawn exit ENOENT',
    );
  });
});
