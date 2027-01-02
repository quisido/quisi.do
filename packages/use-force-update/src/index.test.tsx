import { act, render } from '@testing-library/react';
import { assert, beforeEach, describe, expect, it } from 'vitest';
import useForceUpdate from './index.js';

const FIRST = 0;
const NONE = 0;
const ONCE = 1;
const SECOND = 1;
const THRICE = 3;
const TWICE = 2;

const forceUpdates: Array<() => void> = [];
const TestComponent = (): null => {
  forceUpdates.push(useForceUpdate());
  return null;
};

describe('forceUpdate', () => {
  beforeEach((): void => {
    forceUpdates.splice(FIRST, forceUpdates.length);
    render(<TestComponent />);
  });

  it('should accept no parameters', (): void => {
    const forceUpdate: (() => void) | undefined = forceUpdates.at(FIRST);
    assert(forceUpdate !== undefined);
    expect(forceUpdate).toHaveLength(NONE);
  });

  it('should maintain the same reference', (): void => {
    const forceUpdate: (() => void) | undefined = forceUpdates.at(FIRST);
    assert(forceUpdate !== undefined);

    act((): void => {
      forceUpdate();
    });

    expect(forceUpdates.at(FIRST)).toBe(forceUpdates.at(SECOND));
  });

  it('should update the component', (): void => {
    const forceUpdate: (() => void) | undefined = forceUpdates.at(FIRST);
    assert(forceUpdate !== undefined);
    expect(forceUpdates).toHaveLength(ONCE);

    act((): void => {
      forceUpdate();
    });

    expect(forceUpdates).toHaveLength(TWICE);
    const forceUpdate2: (() => void) | undefined = forceUpdates.at(FIRST);
    assert(forceUpdate2 !== undefined);

    act((): void => {
      forceUpdate2();
    });

    expect(forceUpdates).toHaveLength(THRICE);
  });
});
