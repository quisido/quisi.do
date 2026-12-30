import react from '@vitejs/plugin-react';
import type { VitestConfig } from 'quisido';
import { defineVitestConfig } from 'quisido';

const CONFIG: Readonly<VitestConfig> = defineVitestConfig({ plugins: [react()], test: { environment: 'jsdom' } });

export default CONFIG;
