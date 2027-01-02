import type { InlineConfig } from 'vitest/node';
import type { QuisidoCoverageOptions } from './define-coverage-options.js';

export interface QuisidoVitestInlineConfig extends Omit<Readonly<InlineConfig>, 'coverage'> {
  readonly coverage?: QuisidoCoverageOptions | undefined;
}
