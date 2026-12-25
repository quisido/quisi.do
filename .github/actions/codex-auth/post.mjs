/// <reference types="node" />
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import process from 'node:process';

const escapeData = (data) => data.replace(/%/gu, '%25').replace(/\r/gu, '%0D').replace(/\n/gu, '%0A'),

 getState = (name) => process.env[`STATE_${name}`] ?? '',

 setFailed = (message) => {
  process.exitCode = 1;
  process.stdout.write(`::error::${escapeData(message)}\n`);
};

try {
  // Get auth token hash.
  const codexHome = getState('codex-home'),
   previousAuthJsonHash = getState('auth-json-hash'),
   authJsonPath = join(codexHome, 'auth.json'),
   authJsonBase64 = await readFile(authJsonPath, 'base64'),
   authJsonHash = createHash('sha256').update(authJsonBase64).digest('hex');

  if (previousAuthJsonHash === authJsonHash) {
    process.stdout.write('Authentication token has not changed.\n');
  }

  // If the auth token has changed,
  else {
    process.stdout.write('Authentication token has changed.\n');
    const repo = getState('repository'),
     flags = ['--app', 'actions', '--env', 'codex', '--repo', repo],
     args = ['secret', 'set', 'CODEX_AUTH_JSON', ...flags],
     { status: exitCode } = spawnSync('gh', args, {
      env: { ...process.env, GH_TOKEN: getState('github-token') },
      /* global Buffer */
      input: Buffer.from(authJsonBase64),
      stdio: ['pipe', 'ignore', 'ignore'],
    });

    if (exitCode === 0) {
      process.stdout.write('Successfully updated authentication token.\n');
    } else {
      setFailed(`Failed to set GitHub secret (code ${exitCode})`);
    }
  }
} catch (err) {
  if (err instanceof Error) {
    setFailed(err.message);
  } else {
    setFailed(`Post-action failed with error: ${err}`);
  }
}
