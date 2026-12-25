import { type IConfiguration } from 'dependency-cruiser';
import DEFAULT_CONFIG, { DO_NOT_FOLLOW_PATHS, OPTIONS } from 'quactory/dependency-cruiser';

const CONFIG: Readonly<IConfiguration> = {
  ...DEFAULT_CONFIG,
  options: { ...OPTIONS, doNotFollow: { path: [...DO_NOT_FOLLOW_PATHS, '^(?:\\.cache|\\.tests|dist)/'] } },
};

export default CONFIG;
