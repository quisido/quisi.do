import react from '@vitejs/plugin-react';
import { defineVitestConfig, type VitestConfig } from 'quisido';

const CONFIG: VitestConfig = defineVitestConfig({ plugins: [react()], test: { environment: 'jsdom' } });

export default CONFIG;
