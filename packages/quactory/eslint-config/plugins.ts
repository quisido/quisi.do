import type { Plugin } from '@eslint/core';
import css from '@eslint/css';
import js from '@eslint/js';
import json from '@eslint/json';
import markdown from '@eslint/markdown';
import shell from '@eslint/shell';
import eslintComments from '@eslint-community/eslint-plugin-eslint-comments';
import stylistic from '@stylistic/eslint-plugin';
import vitest from '@vitest/eslint-plugin';
import ecmaScriptSyntax from 'eslint-plugin-es-x';
import functional from 'eslint-plugin-functional';
import importPlugin from 'eslint-plugin-import';
import { importX } from 'eslint-plugin-import-x';
import jsonc from 'eslint-plugin-jsonc';
import noComments from 'eslint-plugin-no-comments';
import prettier from 'eslint-plugin-prettier';
import promise from 'eslint-plugin-promise';
import security from 'eslint-plugin-security';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import sonarjs from 'eslint-plugin-sonarjs';
import { TYPESCRIPT_ESLINT_PLUGIN } from './typescript-eslint-plugin.js';

export const PLUGINS: Readonly<Record<string, Plugin>> = {
  '@stylistic': stylistic,
  '@typescript-eslint': TYPESCRIPT_ESLINT_PLUGIN,
  css,
  'es-x': ecmaScriptSyntax,
  'eslint-comments': eslintComments,
  functional,
  import: importPlugin,
  'import-x': importX,
  js,
  json,
  jsonc,
  markdown,
  'no-comments': noComments,
  prettier,
  promise,
  security,
  shell,
  'simple-import-sort': simpleImportSort,
  sonarjs,
  vitest,
};
