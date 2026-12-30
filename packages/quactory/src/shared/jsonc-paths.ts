/** JSONC files that do not use the `.jsonc` extension. */

export const JSONC_PATHS: readonly string[] = [
  '**/*.code-workspace',
  '**/.hintrc',
  '**/tsconfig.json',
  '.devcontainer/*.json',
  '.vscode/*.json',
  'config/api-extractor.json',
  'opencode.json',
  'tsconfig.*.json',
];
