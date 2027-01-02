#!/usr/bin/env node
import process from 'node:process';

import { attw } from './features/attw/attw.js';
import { tsc } from './features/tsc/tsc.js';
import type { Report } from './types/report.js';
import { logFailureReport } from './utils/log-failure-report.js';
import { writeTestsFile } from './utils/write-tests-file.js';

const [, , command] = process.argv;

// eslint-disable-next-line functional/prefer-immutable-types -- Deliberately mutable.
const eventualReports: Array<Promise<Report>> = [];

switch (command) {
  case 'attw': {
    // eslint-disable-next-line functional/immutable-data -- Deliberately mutable.
    eventualReports.push(attw.run());
    break;
  }

  case 'build': {
    // eslint-disable-next-line functional/immutable-data -- Deliberately mutable.
    eventualReports.push(tsc.run({ build: true }));
    break;
  }

  case 'start': {
    void tsc.run({
      onStdErr(data: string): void {
        globalThis.console.error(data);
      },
      onStdOut(data: string): void {
        globalThis.console.log(data);
      },
      watch: true,
    });
    break;
  }

  case undefined:
  default: {
    globalThis.console.error(`Unknown command: ${command}`);
    process.exitCode = 1;
    break;
  }
}

// eslint-disable-next-line functional/prefer-immutable-types -- Deliberately mutable.
const settledReports: Array<Readonly<PromiseSettledResult<Report>>> = await Promise.allSettled(eventualReports);

if (settledReports.length > 0) {
  await writeTestsFile(`quisido.${command}.json`, JSON.stringify(settledReports));
}

for (const settledReport of settledReports) {
  switch (settledReport.status) {
    case 'fulfilled': {
      const { value: report } = settledReport;
      switch (report.status) {
        case 'failure': {
          logFailureReport(report);
          process.exitCode = 1;
          break;
        }

        case 'skipped':
        case 'success': {
          break;
        }
      }
      break;
    }

    /**
     * Since each ReportingTool is wrapped in a try/catch to return a `Report`
     * with `status: 'failure'`, this case should not be possible.
     */
    case 'rejected': {
      globalThis.console.error('Unexpected settled report error:', settledReport.reason);
      process.exitCode = 1;
      break;
    }
  }
}
