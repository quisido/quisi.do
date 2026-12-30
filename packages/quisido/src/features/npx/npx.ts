import type { ExecutionResult } from '../../utils/execute.js';
import { execute } from '../../utils/execute.js';
import { NPX_COMMAND } from './npx-command.js';

interface Options {
  readonly env?: Readonly<Partial<Record<string, string | undefined>>> | undefined;
  readonly onStdErr?: ((data: string) => void) | undefined;
  readonly onStdOut?: ((data: string) => void) | undefined;
}

async function npx(options: Options, ...args: readonly string[]): Promise<ExecutionResult>;
async function npx(...args: readonly string[]): Promise<ExecutionResult>;
async function npx(options: Options | string, ...args: readonly string[]): Promise<ExecutionResult> {
  const [npxFile] = NPX_COMMAND;
  const npxArgs: readonly string[] = NPX_COMMAND.slice(1);

  if (typeof options === 'string') {
    return await execute(npxFile, [...npxArgs, options, ...args]);
  }

  const { env, onStdErr, onStdOut } = options;
  return await execute(npxFile, [...npxArgs, ...args], { env, onStdErr, onStdOut });
}

export { npx };
