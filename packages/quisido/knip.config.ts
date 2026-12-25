import { type KnipConfiguration } from 'knip';

const CONFIG: Readonly<KnipConfiguration> = {
  entry: ['src/features/vitest/setup-file.ts', 'src/cli.ts', 'src/index.ts', '.dependency-cruiser.ts'],
  ignoreBinaries: ['quisido'],
  ignoreDependencies: ['@arethetypeswrong/cli', '@microsoft/eslint-formatter-sarif', 'markdownlint', 'tslib'],
  project: ['**/*.ts'],
  treatConfigHintsAsErrors: true,
  treatTagHintsAsErrors: true,
};

export default CONFIG;
