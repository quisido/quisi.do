import { cpus } from 'node:os';
import process from 'node:process';

import type { ResolvedConfig } from 'vitest/node';
import { defineCoverageOptions } from './define-coverage-options.js';
import { EXCLUDE } from './exclude.js';
import type { QuisidoVitestInlineConfig } from './quisido-vitest-inline-config.js';

interface Options extends QuisidoVitestInlineConfig {
  readonly disableReports: boolean;
}

type Reporter = ResolvedConfig['reporters'][number];

const MAX_WORKERS: number = cpus().length;

const DEFAULT_REPORTERS: readonly Reporter[] = [
  ['agent', { silent: 'passed-only', summary: true }],
  ['default', { silent: 'passed-only', summary: true }],
  ['hanging-process', {}],
  ['html', { outputDir: '.tests/vitest' }],
  ['json', { outputFile: '.tests/vitest/report.json' }],
  ['junit', { outputFile: '.tests/vitest/report.junit.xml' }],
];

export function defineVitestInlineConfig({
  coverage = {},
  disableReports,
  exclude = [],
  reporters = [],
  setupFiles = [],
  typecheck,
  ...vitestInlineConfig
}: Readonly<Options>): Readonly<QuisidoVitestInlineConfig> {
  const getReporters = (): Readonly<Extract<QuisidoVitestInlineConfig['reporters'], unknown[]>> => {
    if (disableReports) {
      return [];
    }

    if (Array.isArray(reporters)) {
      return [...DEFAULT_REPORTERS, ...reporters];
    }

    return [...DEFAULT_REPORTERS, reporters];
  };

  const getSetupFiles = (): readonly string[] => {
    if (typeof setupFiles === 'string') {
      return [setupFiles];
    }

    return setupFiles;
  };

  return {
    attachmentsDir: '.tests/vitest/attachments',
    clearMocks: true,
    coverage: defineCoverageOptions(coverage),
    environment: 'node',
    exclude: [...EXCLUDE, ...exclude],
    isolate: process.env['CI'] !== 'true',
    maxConcurrency: MAX_WORKERS,
    maxWorkers: MAX_WORKERS,
    mockReset: true,
    name: 'Vitest',
    // pool: 'typescript',
    reporters: [...getReporters()],
    restoreMocks: true,
    setupFiles: ['quisido/vitest-setup-file.js', ...getSetupFiles()],
    silent: 'passed-only',
    typecheck: { ...typecheck, enabled: false },
    ...vitestInlineConfig,
  };
}
