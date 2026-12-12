import type { SettingsConfig } from '@eslint/core';

export const SETTINGS: Readonly<SettingsConfig> = {
  'es-x': { aggressive: true },
  'import-x/extensions': ['.js', '.json', '.jsonc'],
  vitest: { typecheck: true },
};
