import { describe, expect, it } from 'vitest';
import type { InputController, PressAction } from './input.js';
import { createInput } from './input.js';

const sendKey = (type: 'keydown' | 'keyup', code: string, repeat = false): void => {
  window.dispatchEvent(new KeyboardEvent(type, { code, repeat }));
};

const setupInput = (): Readonly<{ controller: InputController; presses: readonly PressAction[] }> => {
  const collected: PressAction[] = [];
  const controller = createInput(window.document.createElement('canvas'), {
    onPress: (action: PressAction): void => {
      collected.push(action);
    },
  });

  return { controller, presses: collected };
};

describe(createInput, () => {
  it('holds right while the right arrow or D is down', () => {
    const { controller } = setupInput();

    sendKey('keydown', 'ArrowRight');

    expect(controller.bindings.right).toBe(true);

    sendKey('keyup', 'ArrowRight');

    expect(controller.bindings.right).toBe(false);

    sendKey('keydown', 'KeyD');

    expect(controller.bindings.right).toBe(true);

    sendKey('keyup', 'KeyD');

    expect(controller.bindings.right).toBe(false);
  });

  it('holds left while the left arrow or A is down', () => {
    const { controller } = setupInput();

    sendKey('keydown', 'ArrowLeft');

    expect(controller.bindings.left).toBe(true);

    sendKey('keyup', 'ArrowLeft');

    expect(controller.bindings.left).toBe(false);

    sendKey('keydown', 'KeyA');

    expect(controller.bindings.left).toBe(true);

    sendKey('keyup', 'KeyA');

    expect(controller.bindings.left).toBe(false);
  });

  it('drops held directions when the listeners are disposed', () => {
    const { controller } = setupInput();
    sendKey('keydown', 'ArrowRight');
    controller.dispose();

    expect(controller.bindings.right).toBe(false);

    sendKey('keydown', 'ArrowLeft');

    expect(controller.bindings.left).toBe(false);
  });

  it('maps menu keys to discrete presses', () => {
    const { presses } = setupInput();

    sendKey('keydown', 'Enter');
    sendKey('keydown', 'ArrowUp');
    sendKey('keydown', 'KeyW');
    sendKey('keydown', 'ArrowDown');
    sendKey('keydown', 'KeyS');
    sendKey('keydown', 'Escape');

    expect(presses).toEqual(['start', 'start', 'start', 'refuse', 'refuse', 'select']);
  });

  it('ignores key repeat for discrete presses', () => {
    const { presses } = setupInput();

    sendKey('keydown', 'Enter');
    sendKey('keydown', 'Enter', true);

    expect(presses).toEqual(['start']);
  });
});
