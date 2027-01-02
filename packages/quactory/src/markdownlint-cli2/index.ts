import type { Configuration } from 'markdownlint';

interface Options {
  readonly $schema?: string | undefined;
  readonly config?: Configuration | undefined;
  readonly customRules?: readonly unknown[];
  readonly fix?: boolean | undefined;
  readonly gitignore?: boolean | undefined;
  readonly globs?: readonly string[] | undefined;
  readonly ignores?: readonly string[] | undefined;
  readonly noBanner?: boolean | undefined;
  readonly noInlineConfig?: boolean | undefined;
  readonly outputFormatters?: readonly unknown[] | undefined;
  readonly overrides?: readonly Override[] | undefined;
}

interface Override {
  readonly combine: 'merge' | 'replace';
  readonly config: Configuration;
  readonly files: readonly string[];
}

const IGNORES: readonly string[] = [
  '_site/',
  '.agents/skills/modern-web-guidance/',
  '.ruff_cache/',
  '.wrangler/',
  'coverage/',
  'node_modules/',
];

const MARKDOWNLINT_CLI2: Options = {
  $schema:
    'https://raw.githubusercontent.com/DavidAnson/markdownlint-cli2/v0.24.2/schema/markdownlint-cli2-config-schema.json',
  config: {
    default: false,
    MD004: 'error',
    MD005: 'error',
    MD007: 'error',
    MD009: 'error',
    MD010: 'error',
    MD011: 'error',
    MD012: 'error',
    MD014: 'error',
    MD018: 'error',
    MD019: 'error',
    MD020: 'error',
    MD021: 'error',
    MD022: 'error',
    MD023: 'error',
    MD026: 'error',
    MD027: 'error',
    MD029: 'error',
    MD030: 'error',
    MD031: 'error',
    MD032: 'error',
    MD034: 'error',
    MD037: 'error',
    MD038: 'error',
    MD039: 'error',
    MD044: 'error',
    MD047: 'error',
    MD049: 'error',
    MD050: 'error',
    MD051: 'error',
    MD053: 'error',
    MD054: 'error',
    MD058: 'error',
    MD060: 'error',
  },
  gitignore: true,
  ignores: IGNORES,
  noBanner: true,
  noInlineConfig: true,
};

export type { Options, Override };
export default MARKDOWNLINT_CLI2;
export { IGNORES };
