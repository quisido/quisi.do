import type { VitestConfig } from 'quisido';
import { defineVitestConfig } from 'quisido';

const CONFIG: Readonly<VitestConfig> = defineVitestConfig({ test: { coverage: { enabled: false } } });

export default CONFIG;
