import options, { IGNORES } from 'quactory/markdownlint-cli2';

/** @type {import('quactory/markdownlint-cli2').Options} */
const OPTIONS = {
  ...options,
  ignores: [...IGNORES, '.cache/', '.tests/', 'dist/'],
};

export default OPTIONS;
