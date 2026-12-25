/// <reference types="node" />
import assert from 'node:assert';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

export async function execute(command: string, ...args: readonly string[]): Promise<string> {
  try {
    const { stdout } = await execFileAsync(command, args, { encoding: 'utf8' });
    return stdout;
  } catch (error: unknown) {
    const prefix = `Command \`${command} ${args.join(' ')}\` exited unsuccessfully: `;
    assert(error instanceof Error, `${prefix}${String(error)}`);
    throw new Error(`${prefix}${error.message}`);
  }
}
