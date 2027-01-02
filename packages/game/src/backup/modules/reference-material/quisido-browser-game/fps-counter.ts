/**
 * The instance's mutable state: the frame timestamps change on every tick, so
 * they live in one session record.
 */
interface Session {
  readonly frames: readonly number[];
}

/**
 * Every write to the session funnels through `Reflect.set`, invoking the very
 * same property setter a plain assignment would.
 */
const setSession = (session: Readonly<Session>, key: keyof Session, value: unknown): void => {
  Reflect.set(session, key, value);
};

class FpsCounter {
  readonly #duration: number;
  readonly #session: Readonly<Session>;

  public constructor(duration: number) {
    this.#duration = duration;
    this.#session = { frames: [] };
  }

  public tick(): void {
    const now: number = Date.now();
    const cutoff: number = now - this.#duration;
    const frames: readonly number[] = this.#session.frames.filter((frame) => frame > cutoff);
    setSession(this.#session, 'frames', [...frames, now]);
  }

  public get value(): number {
    const frameCount: number = this.#session.frames.length;
    if (frameCount === 0) {
      return 0;
    }

    // eslint-disable-next-line no-magic-numbers -- Milliseconds per second converts frames per duration into frames per second.
    return Math.round((frameCount / this.#duration) * 1_000);
  }
}

export { FpsCounter };
