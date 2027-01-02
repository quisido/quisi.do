import type { VitestConfig } from 'quisido';
import { defineVitestConfig } from 'quisido';

const CONFIG: Readonly<VitestConfig> = defineVitestConfig({
  test: {
    coverage: { enabled: false },
    environment: 'jsdom',
    projects: [
      { test: { exclude: ['./src/modules/reference-material/'], name: 'Game' } },
      { test: { include: ['./src/modules/reference-material/**/*.test.ts'], name: 'Reconciler' } },
    ],
    setupFiles: ['./tests/setup-file.ts'],
  },
});

export default CONFIG;
