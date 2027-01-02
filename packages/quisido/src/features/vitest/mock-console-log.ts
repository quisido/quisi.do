import type { MockInstance } from 'vitest';
import { vi } from 'vitest';
import { stringify } from '../../utils/stringify.js';

type Procedure<A extends readonly unknown[] = readonly unknown[], R = unknown> = (...args: A) => R;

const createThrowyFunction =
  <A extends readonly unknown[]>(name: string): Procedure<A, never> =>
  (...messages: A): never => {
    const message: string = messages.map(stringify).join(' ');
    throw new Error(message, { cause: name });
  };

const spyOn = <A extends readonly unknown[], R, K extends string>(
  name: string,
  object: Readonly<Record<K, Procedure<A, R>>>,
  key: K,
): (() => void) => {
  const mockedImpl: Procedure<A, never> = createThrowyFunction(name);
  const mockInstance: Readonly<MockInstance> = vi
    // @ts-expect-error Not sure why the spyOn type is wylin'.
    .spyOn(object, key)
    .mockImplementation(mockedImpl);

  return (): void => {
    mockInstance.mockRestore();
  };
};

// eslint-disable-next-line functional/prefer-immutable-types -- Deliberately mutable.
const MOCKED_PROCEDURES = new Set<Procedure>();

const mockConsoleLog = (): void => {
  const restoreDebug: Procedure = spyOn('console.debug', console, 'debug');
  // eslint-disable-next-line functional/immutable-data -- Deliberately mutable.
  MOCKED_PROCEDURES.add(restoreDebug);

  const restoreError: Procedure = spyOn('console.error', console, 'error');
  // eslint-disable-next-line functional/immutable-data -- Deliberately mutable.
  MOCKED_PROCEDURES.add(restoreError);

  const restoreInfo: Procedure = spyOn('console.info', console, 'info');
  // eslint-disable-next-line functional/immutable-data -- Deliberately mutable.
  MOCKED_PROCEDURES.add(restoreInfo);

  const restoreLog: Procedure = spyOn('console.log', console, 'log');
  // eslint-disable-next-line functional/immutable-data -- Deliberately mutable.
  MOCKED_PROCEDURES.add(restoreLog);

  const restoreWarn: Procedure = spyOn('console.warn', console, 'warn');
  // eslint-disable-next-line functional/immutable-data -- Deliberately mutable.
  MOCKED_PROCEDURES.add(restoreWarn);
};

const restoreConsoleLog = (): void => {
  for (const restoreProcedure of MOCKED_PROCEDURES) {
    restoreProcedure();
    // eslint-disable-next-line functional/immutable-data -- Deliberately mutable.
    MOCKED_PROCEDURES.delete(restoreProcedure);
  }
};

export { mockConsoleLog, restoreConsoleLog };
