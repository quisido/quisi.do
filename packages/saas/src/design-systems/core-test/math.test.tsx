import type { ReactElement, ReactNode } from 'react';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import importTestedDesignSystem from './import-tested-design-system.js';
import render from './render.js';

const { Math: MathComponent } = await importTestedDesignSystem();

const QUADRATIC_FORMULA_TEX = String.raw`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`;
const SPOKEN_QUADRATIC_FORMULA =
  'x equals negative b plus or minus the square root of b squared minus 4 a c, divided by 2 a';

const createMathElement = (
  type: string,
  children: ReactNode | readonly ReactNode[],
  props?: Record<string, string>,
): ReactElement => {
  if (Array.isArray(children)) {
    return createElement(type, props, ...(children as readonly ReactNode[]));
  }

  return createElement(type, props, children);
};

describe('Math', (): void => {
  it('should expose native MathML as math', (): void => {
    const { getByRole, getRoleCount } = render(
      <MathComponent>
        {createMathElement('mrow', [
          createMathElement('mi', 'x'),
          createMathElement('mo', '='),
          createMathElement('mn', '2'),
        ])}
      </MathComponent>,
    );

    const math: HTMLElement = getByRole('math');

    expect(math.namespaceURI).toBe('http://www.w3.org/1998/Math/MathML');
    expect(math).toMatchTextContent('x=2');
    expect(getRoleCount('math')).toBe(1);
  });

  it('should support embedded TeX annotations for polyfills', (): void => {
    const { getByRole } = render(
      <MathComponent>
        {createMathElement('semantics', [
          createMathElement('mrow', [
            createMathElement('mi', 'x'),
            createMathElement('mo', '='),
            createMathElement('mfrac', [
              createMathElement('mrow', [
                createMathElement('mo', '-'),
                createMathElement('mi', 'b'),
                createMathElement('mo', '+-'),
                createMathElement('msqrt', [
                  createMathElement('msup', [
                    createMathElement('mi', 'b'),
                    createMathElement('mn', '2'),
                  ]),
                  createMathElement('mo', '-'),
                  createMathElement('mn', '4'),
                  createMathElement('mi', 'a'),
                  createMathElement('mi', 'c'),
                ]),
              ]),
              createMathElement('mrow', [
                createMathElement('mn', '2'),
                createMathElement('mi', 'a'),
              ]),
            ]),
          ]),
          createMathElement('annotation', QUADRATIC_FORMULA_TEX, {
            encoding: 'TeX',
          }),
        ])}
      </MathComponent>,
    );

    const math: HTMLElement = getByRole('math');
    const annotation: Element | null = math.querySelector(
      'annotation[encoding="TeX"]',
    );

    expect(annotation).not.toBeNull();
    expect(annotation).toMatchTextContent(QUADRATIC_FORMULA_TEX);
  });

  it('should support textual representations such as TeX', (): void => {
    const { getByName } = render(
      <MathComponent label="Quadratic formula">
        {QUADRATIC_FORMULA_TEX}
      </MathComponent>,
    );

    const math: HTMLElement = getByName('math', 'Quadratic formula');

    expect(math).toMatchTextContent(QUADRATIC_FORMULA_TEX);
  });

  it('should support external labels for spoken math alternatives', (): void => {
    const { getByName } = render(
      <>
        <span id="spoken-quadratic-formula">{SPOKEN_QUADRATIC_FORMULA}</span>
        <MathComponent labelledBy="spoken-quadratic-formula">
          {QUADRATIC_FORMULA_TEX}
        </MathComponent>
      </>,
    );

    const math: HTMLElement = getByName('math', SPOKEN_QUADRATIC_FORMULA);

    expect(math).toHaveAttribute('aria-labelledby', 'spoken-quadratic-formula');
  });

  it('should support image fallbacks with text alternatives', (): void => {
    const { getByName } = render(
      <MathComponent label={SPOKEN_QUADRATIC_FORMULA}>
        <img
          alt=""
          aria-hidden="true"
          src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
        />
      </MathComponent>,
    );

    const math: HTMLElement = getByName('math', SPOKEN_QUADRATIC_FORMULA);

    expect(math).toHaveAttribute('aria-label', SPOKEN_QUADRATIC_FORMULA);
    expect(math.querySelector('img')).toHaveAttribute('aria-hidden', 'true');
  });
});
