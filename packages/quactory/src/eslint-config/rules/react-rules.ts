import type { RulesConfig } from '@eslint/core';

// Support ARIA 1.3 roles.
const ARIA_ROLE_OPTIONS = { allowedInvalidRoles: ['comment', 'image', 'suggestion'] } as const;

export const REACT_RULES: Readonly<RulesConfig> = {
  'jsx-a11y/anchor-ambiguous-text': 'error',
  'jsx-a11y/aria-role': ['error', ARIA_ROLE_OPTIONS],
  // Redundant roles aren't harmful but can enable tests to `getByRole`.
  'jsx-a11y/no-redundant-roles': 'off',
  'perfectionist/sort-jsx-props': 'error',
  'react-compiler/react-compiler': 'error',
  'react-hooks/exhaustive-deps': 'error',
  'react-hooks/rules-of-hooks': 'error',
  'react-refresh/only-export-components': 'error',
};
