import type { RefObject } from 'react';
import { useCallback, useLayoutEffect, useRef } from 'react';

export default function useEffectEvent<A extends readonly unknown[], T>(
  fn: (...args: A) => T,
): (...args: A) => T {
  const fnRef: RefObject<(...args: A) => T> = useRef(fn);

  useLayoutEffect((): void => {
    fnRef.current = fn;
  }, [fn]);

  return useCallback((...args: A): T => fnRef.current(...args), []);
}
