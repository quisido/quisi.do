/**
 * The dependency-cruiser TypeScript parser doesn't support `.js` extensions, so we must import the built config
 * instead.
 */
import type { IConfiguration } from 'dependency-cruiser';
import DEFAULT_CONFIG, { DO_NOT_FOLLOW_PATHS, OPTIONS } from './out/dependency-cruiser/index.js';

const CONFIG: Readonly<IConfiguration> = {
  ...DEFAULT_CONFIG,
  options: { ...OPTIONS, doNotFollow: [...DO_NOT_FOLLOW_PATHS, 'out/'] },
};

export default CONFIG;
