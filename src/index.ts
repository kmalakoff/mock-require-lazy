import Module from 'module';
import type * as Core from './core.ts';

// `node -e`, `node -p` and stdin scripts define require and __filename as globals, so a typeof check alone
// sends the ESM build down the CJS branch there; only the CJS build has module-scoped bindings that differ from the globals.
const _require = typeof require !== 'undefined' && require !== global.require ? require : Module.createRequire(import.meta.url);
const isCJS = typeof require !== 'undefined' && require !== global.require;
// Both package conditions delegate to the same CJS instance and registry.
const core: typeof Core = _require(isCJS ? './core.js' : '../cjs/core.js');

export default core.default;
export const mockRequire = core.mockRequire;
export const mockImport = core.mockImport;
export const stop = core.stop;
export const stopAll = core.stopAll;
export const reRequire = core.reRequire;
export const reImport = core.reImport;
export type * from './types.ts';
