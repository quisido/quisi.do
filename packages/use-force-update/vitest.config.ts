import { defineVitestConfig, type VitestConfig } from 'quisido';

const CONFIG: VitestConfig = defineVitestConfig({ test: { environment: 'jsdom' } });

export default CONFIG;
