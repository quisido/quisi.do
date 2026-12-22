import assert from 'node:assert';
import { type ChildProcess, type Serializable, spawn } from 'node:child_process';

import getScriptCommand from './get-script-command.js';
import handleNpmExecError from './handle-npm-exec-error.js';
import logCommand from './log-command.js';

const [FILE, ...ARGS] = getScriptCommand();
const MAX_CONSOLE_LENGTH = 120;

const toReason = (code: number | null, signal: NodeJS.Signals | null): string => {
  if (code !== null) {
    return `exit code ${code}`;
  }

  if (signal !== null) {
    return `signal ${signal}`;
  }

  return 'unknown reason';
};

const spawnAsync = async (command: string, args: readonly string[]): Promise<string> => {
  const childProcess: ChildProcess = spawn(command, args, {
    shell: false,
    stdio: ['inherit', 'pipe', 'pipe'],
    timeout: 900000, // 15 minutes
  });

  const { stderr, stdout } = childProcess;
  assert(stderr !== null, `Expected child process to have an error stream for ${command} ${args.join(' ')}.`);
  assert(stdout !== null, `Expected child process to have an output stream for ${command} ${args.join(' ')}.`);

  const stderrChunks: string[] = [];
  const stdoutChunks: string[] = [];

  stderr.on('data', (chunk: Serializable): void => {
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    globalThis.console.error(chunk.toString().replace(/\r?\n$/u, ''));
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    stderrChunks.push(chunk.toString());
  });

  stdout.on('data', (chunk: Serializable): void => {
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    globalThis.console.log(chunk.toString().replace(/\r?\n$/u, ''));
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    stdoutChunks.push(chunk.toString());
  });

  return new Promise((resolve, reject): void => {
    childProcess.on('error', reject);

    childProcess.on('exit', (code: number | null, signal: NodeJS.Signals | null) => {
      stderr.destroy();
      stdout.destroy();

      const stdoutStr: string = stdoutChunks.join('');

      if (code === 0) {
        resolve(stdoutStr);
      } else {
        const reason: string = toReason(code, signal);

        reject(
          new Error(
            `Command "${command} ${args.join(' ')}" failed (${reason}):
${stdoutStr}
${stderrChunks.join('')}`,
          ),
        );
      }
    });
  });
};

export default async function npmExec(...script: string[]): Promise<string> {
  globalThis.console.log(' ');
  globalThis.console.log('-'.repeat(MAX_CONSOLE_LENGTH));
  globalThis.console.log(' ');
  logCommand('npm', ...script);

  try {
    return await spawnAsync(FILE, [...ARGS, ...script]);
  } catch (err: unknown) {
    return handleNpmExecError(err, script);
  }
}
