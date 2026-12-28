declare module 'dd-trace/esbuild' {
  import type { PluginOption } from 'vite';

  // eslint-disable-next-line functional/prefer-immutable-types -- `PluginOption`s must be mutable.
  const ddPlugin: PluginOption;
  export default ddPlugin;
}
