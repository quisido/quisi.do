import { defineVitestConfig, type VitestConfig } from 'quisido';

const CONFIG: Readonly<VitestConfig> = defineVitestConfig({ test: { environment: 'jsdom' } });

export default CONFIG;
