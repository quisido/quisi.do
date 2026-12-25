import { useMemo } from 'react';
import mapValueToDependencies from '../utils/map-value-to-dependencies.js';

export default function useShallowMemo<T extends boolean | null | number | object | string | undefined>(obj: T): T {
  // eslint-disable-next-line react-compiler/react-compiler, react-hooks/exhaustive-deps -- The deps array is computed by `mapValueToDependencies`, which the rules cannot verify statically.
  return useMemo((): T => obj, mapValueToDependencies(obj));
}
