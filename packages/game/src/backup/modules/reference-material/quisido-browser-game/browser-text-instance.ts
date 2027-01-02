import { type TextInstance } from '../quisido-reconciler/index.js';
import { noop } from './noop.js';

/**
 * `BrowserTextInstance` is for plain text.
 * For stylized text, such as speech bubbles, see `TextInstance`.
 */

/**
 * The instance's mutable state: `hidden` and `text` change as the reconciler
 * hides, unhide, resets, and updates the instance, so they live in one
 * session record.
 */
interface Session {
  readonly hidden: boolean;
  readonly text: string;
}

/**
 * Every write to the session funnels through `Reflect.set`, invoking the very
 * same property setter a plain assignment would.
 */
const setSession = (session: Readonly<Session>, key: keyof Session, value: unknown): void => {
  Reflect.set(session, key, value);
};

class BrowserTextInstance implements TextInstance {
  readonly #session: Readonly<Session>;

  public constructor(text: string) {
    this.#session = { hidden: false, text };
  }

  public get hidden(): boolean {
    return this.#session.hidden;
  }

  public hide(): void {
    setSession(this.#session, 'hidden', true);
  }

  public readonly remove: VoidFunction = noop;

  public reset(): void {
    setSession(this.#session, 'text', '');
  }

  public get text(): string {
    return this.#session.text;
  }

  public unhide(text: string): void {
    setSession(this.#session, 'hidden', false);
    setSession(this.#session, 'text', text);
  }

  public update(_oldText: string, newText: string): void {
    setSession(this.#session, 'text', newText);
  }
}

export { BrowserTextInstance };
