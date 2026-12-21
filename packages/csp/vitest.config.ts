import { defineVitestConfig, type VitestConfig } from 'quisido';

const CONFIG: VitestConfig = defineVitestConfig({ test: { coverage: { enabled: false } } });

export default CONFIG;
