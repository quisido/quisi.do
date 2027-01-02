import type { VitestConfig } from 'quisido';
import { defineVitestConfig } from 'quisido';

const CONFIG: Readonly<VitestConfig> = defineVitestConfig({ test: { environment: 'jsdom' } });

export default CONFIG;
