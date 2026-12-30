import type { ViteUserConfig } from 'vitest/config';
import type { QuisidoVitestInlineConfig } from './quisido-vitest-inline-config.js';

export interface QuisidoUserConfig extends Omit<Readonly<ViteUserConfig>, 'test'> {
  readonly test?: QuisidoVitestInlineConfig | undefined;
}
