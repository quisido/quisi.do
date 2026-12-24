import type { RulesConfig } from '@eslint/core';

const TRAILING_ROOT_KEYS: readonly string[] = [
  'scripts',

  'bin',
  'bugs',
  'exports',
  'funding',
  'imports',
  'keywords',
  'publishConfig',
  'repository',
  'workspaces',

  'allowScripts',
  'dependencies',
  'devDependencies',
  'overrides',
  'peerDependencies',
  'peerDependenciesMeta',
  'resolutions',
];

// In addition to `json-rules.ts`:
export const PACKAGE_JSON_RULES: Readonly<RulesConfig> = {
  'jsonc/sort-keys': [
    'error',

    // name first, version second, objects last
    {
      order: [
        'name',
        'version',
        { keyPattern: `^(?!(?:${TRAILING_ROOT_KEYS.join('|')})$)`, order: { natural: true, type: 'asc' } },
        ...TRAILING_ROOT_KEYS,
      ],
      pathPattern: '^$',
    },

    // exports.*: types first, default last
    {
      order: ['types', { keyPattern: '^(?!(default)$)', order: { natural: true, type: 'asc' } }, 'default'],
      pathPattern: 'exports',
    },

    // scripts: NPM built-ins first
    { order: ['build', 'start', 'stop', 'test', { order: { natural: true, type: 'asc' } }], pathPattern: 'scripts' },

    // dependencies, devDependencies: `natural: false` to match `npm install`.
    { order: { natural: false, type: 'asc' }, pathPattern: '^d(?:evD)?ependencies$' },

    // Everything else
    { order: { natural: true, type: 'asc' }, pathPattern: '.*' },
  ],
};
