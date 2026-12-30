import { mkdir, writeFile } from 'node:fs/promises';

import { joinCwdPath } from './join-path.js';

// Writes a test output file to the `.tests` directory.

export async function writeTestsFile(path: string, content: string): Promise<string> {
  const testsDir: string = joinCwdPath('.tests');

  // Ensure the directory exists before writing to it.
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- This module is only called by its author.
  await mkdir(testsDir, { recursive: true });

  const testsPath: string = joinCwdPath('.tests', path);

  // eslint-disable-next-line security/detect-non-literal-fs-filename -- This module is only called by its author.
  await writeFile(testsPath, content, 'utf8');
  return testsPath;
}
