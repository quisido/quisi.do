import { type BundleType } from 'react-reconciler';

const DEVELOPMENT_BUNDLE_TYPE: 1 = 1 satisfies BundleType;

const PRODUCTION_BUNDLE_TYPE: 0 = 0 satisfies BundleType;
const VERSION = '0.0.1';

export { DEVELOPMENT_BUNDLE_TYPE, PRODUCTION_BUNDLE_TYPE, VERSION };
