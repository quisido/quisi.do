import { describe, expect, it } from 'vitest';
import { flipLabel, flipPoints } from './scoring.js';

describe(flipPoints, () => {
  it('pays nothing for a plain landing', () => {
    expect(flipPoints([])).toBe(0);
  });

  it('matches the original scoring table', () => {
    expect(flipPoints(['right'])).toBe(50);
    expect(flipPoints(['right', 'right'])).toBe(150);
    expect(flipPoints(['right', 'left'])).toBe(180);
    expect(flipPoints(['right', 'right', 'right'])).toBe(350);
    expect(flipPoints(['right', 'right', 'left'])).toBe(500);
  });

  it('keeps paying a bonus beyond three flips', () => {
    expect(flipPoints(['right', 'right', 'left', 'right'])).toBe(650);
  });
});

describe(flipLabel, () => {
  it('labels landings the way the popups show them', () => {
    expect(flipLabel([])).toBe('RAD!');
    expect(flipLabel(['right'])).toBe('1 FLIP');
    expect(flipLabel(['right', 'left'])).toBe('2 FLIPS');
  });
});
