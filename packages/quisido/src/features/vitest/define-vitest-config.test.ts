import { afterEach, assert, beforeEach, describe, expect, it } from 'vitest';
import { defineVitestConfig } from '../../index.js';

describe(defineVitestConfig, (): void => {
  it('places generated test artifacts under .tests', (): void => {
    const config = defineVitestConfig({});

    assert(config.test !== undefined);

    expect(config.test.attachmentsDir).toBe('.tests/vitest/attachments');
    expect(config.test.reporters).toContainEqual(['html', { outputDir: '.tests/vitest' }]);
  });

  it('extends a custom setup file', (): void => {
    const config = defineVitestConfig({ disableReports: true, test: { setupFiles: 'custom-setup.ts' } });

    assert(config.test !== undefined);

    expect(config.test.setupFiles).toEqual(['quisido/vitest-setup-file.js', 'custom-setup.ts']);
  });

  it('imports VS Code workspace files', (): void => {
    const config = defineVitestConfig({ disableReports: true });
    const [plugin] = config.plugins ?? [];

    assert(typeof plugin === 'object' && plugin !== null && !Array.isArray(plugin) && 'transform' in plugin);
    const { transform } = plugin;
    assert(typeof transform === 'function');

    expect(Reflect.apply(transform, undefined, ['{ "folders": [] }', 'test.code-workspace'])).toBe(
      'export default { "folders": [] };',
    );
    expect(Reflect.apply(transform, undefined, ['content', 'test.ts'])).toBeUndefined();
  });

  it('supports custom reporters', (): void => {
    const config = defineVitestConfig({ disableReports: false, test: { reporters: 'dot' } });

    assert(config.test !== undefined);

    expect(config.test.reporters).toContainEqual('dot');
  });

  describe('VS Code extension', (): void => {
    beforeEach((): void => {
      process.env['VITEST_VSCODE'] = 'true';
    });

    afterEach((): void => {
      delete process.env['VITEST_VSCODE'];
    });

    it('should not generate reports', (): void => {
      const config = defineVitestConfig({});
      assert(config.test !== undefined);

      expect(config.test.reporters).toStrictEqual([]);
    });
  });
});
