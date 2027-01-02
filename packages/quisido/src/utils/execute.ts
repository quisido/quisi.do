import type { ChildProcess, ExecException } from 'node:child_process';
import { execFile } from 'node:child_process';
import { EOL } from 'node:os';
import process from 'node:process';

import { hasToStringMethod } from './has-to-string-method.js';

interface Options {
  readonly env?: Partial<Record<string, string | undefined>> | undefined;
  readonly onStdErr?: ((data: string) => void) | undefined;
  readonly onStdOut?: ((data: string) => void) | undefined;
}

const ERROR_STATUS_CODE = 1;
const DEFAULT_ENV: Readonly<Partial<Record<string, string | undefined>>> = {};
const SUCCESS_STATUS_CODE = 0;

export interface ExecutionResult {
  readonly exitCode: number;
  readonly stderr: string;
  readonly stdout: string;
}

export async function execute(
  command: string,
  args: readonly string[],
  { env = DEFAULT_ENV, onStdErr, onStdOut }: Options = {},
): Promise<ExecutionResult> {
  return new Promise<ExecutionResult>((resolve): void => {
    const childProcess: Readonly<ChildProcess> = execFile(
      command,
      args,
      { cwd: process.cwd(), encoding: 'utf8', env: { ...process.env, ...env }, shell: false },
      // eslint-disable-next-line promise/prefer-await-to-callbacks -- There is no async version of this.
      (err: null | Readonly<ExecException>, stdout: string, stderr: string): void => {
        const { exitCode } = childProcess;

        if (err === null) {
          resolve({ exitCode: exitCode ?? SUCCESS_STATUS_CODE, stderr, stdout });
          return;
        }

        const errMessage: string = (err.message.split('Command failed: ')[0] ?? '').trim();

        resolve({ exitCode: exitCode ?? ERROR_STATUS_CODE, stderr: [stderr, errMessage].join(EOL).trim(), stdout });
      },
    );

    if (typeof onStdOut !== 'undefined' && childProcess.stdout !== null) {
      childProcess.stdout.on('data', (chunk: unknown): void => {
        if (!hasToStringMethod(chunk)) {
          return;
        }

        const str: unknown = chunk.toString();
        if (typeof str !== 'string') {
          return;
        }
        onStdOut(str);
      });
    }

    if (typeof onStdErr !== 'undefined' && childProcess.stderr !== null) {
      childProcess.stderr.on('data', (chunk: unknown) => {
        if (!hasToStringMethod(chunk)) {
          return;
        }

        const str: unknown = chunk.toString();
        if (typeof str !== 'string') {
          return;
        }
        onStdErr(str);
      });
    }
  });
}
