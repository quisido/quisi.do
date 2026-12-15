import { expect, vi } from 'vitest';

const mockError = vi.fn();
const mockInfo = vi.fn();

vi.spyOn(console, 'error').mockImplementation(mockError);
vi.spyOn(console, 'log').mockImplementation(mockInfo);

const expectErrorLog = (message: unknown): void => {
  expect(mockError).toHaveBeenCalledWith(JSON.stringify(message));
};

const expectInfoLog = (message: unknown): void => {
  expect(mockInfo).toHaveBeenCalledWith(JSON.stringify(message));
};

export { expectErrorLog, expectInfoLog };
