import json from '@eslint/json';
import jsonc from 'eslint-plugin-jsonc';
import stylistic from '@stylistic/eslint-plugin';
import type { Plugin } from '@eslint/core';
import { importX } from 'eslint-plugin-import-x';
import prettier from 'eslint-plugin-prettier';
import promise from 'eslint-plugin-promise';
import security from 'eslint-plugin-security';
import sonarjs from 'eslint-plugin-sonarjs';
import functional from 'eslint-plugin-functional';
import vitest from '@vitest/eslint-plugin';
import ecmaScriptSyntax from 'eslint-plugin-es-x';
import eslintComments from '@eslint-community/eslint-plugin-eslint-comments';
import noComments from 'eslint-plugin-no-comments';
import { TYPESCRIPT_ESLINT_PLUGIN } from './typescript-eslint-plugin.js';

export const PLUGINS: Readonly<Record<string, Plugin>> = {
  '@stylistic': stylistic,
  '@typescript-eslint': TYPESCRIPT_ESLINT_PLUGIN,
  'es-x': ecmaScriptSyntax,
  'eslint-comments': eslintComments,
  functional,
  'import-x': importX,
  json,
  jsonc,
  'no-comments': noComments,
  prettier,
  promise,
  security,
  sonarjs,
  vitest,
};
