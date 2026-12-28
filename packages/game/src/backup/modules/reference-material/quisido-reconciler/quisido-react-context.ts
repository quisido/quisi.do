import type { Context } from 'react';
import { createContext } from 'react';
import type { ReactContext } from 'react-reconciler';

interface QuisidoReactContextOptions<T> {
  readonly threadCount?: number | undefined;
  readonly typeOf?: symbol | number | undefined;
  readonly value: T;
}

const createQuisidoReactContext = <T>({
  threadCount = 0,
  value,
}: QuisidoReactContextOptions<T>): Readonly<Context<T> & ReactContext<T>> => {
  // eslint-disable-next-line @typescript-eslint/consistent-type-assertions, @typescript-eslint/no-unsafe-type-assertion -- React's `createContext` builds the full context object at runtime, but its public type omits the reconciler's internal fields.
  const context: Readonly<Context<T> & ReactContext<T>> = createContext<T>(value) as Context<T> & ReactContext<T>;

  /*
   * React Reconciler reads `_threadCount` off the context object, which
   * React's `createContext` does not expose, so the property is grafted on.
   */
  Reflect.set(context, '_threadCount', threadCount);

  return context;
};

export { createQuisidoReactContext, type QuisidoReactContextOptions };
