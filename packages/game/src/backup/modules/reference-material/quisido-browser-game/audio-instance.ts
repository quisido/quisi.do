import { type Instance } from '../quisido-reconciler/index.js';
import { type BrowserFamily } from './browser-family.js';
import { type BrowserTextInstance } from './browser-text-instance.js';
import { playAudio } from './play-audio.js';
import { type AudioProps } from './props.js';

const throwChildMethodError = (): never => {
  throw new Error('Audio cannot have children.');
};

/**
 * The instance's mutable state: the stop handle changes as audio mounts and
 * unmounts, so it lives in one session record.
 */
interface Session {
  readonly stopAudio: VoidFunction | null;
}

/**
 * Every write to the session funnels through `Reflect.set`, invoking the very
 * same property setter a plain assignment would.
 */
const setSession = (session: Readonly<Session>, key: keyof Session, value: unknown): void => {
  Reflect.set(session, key, value);
};

class AudioInstance implements Instance<AudioProps, BrowserTextInstance, BrowserFamily> {
  public readonly appendChild: () => never = throwChildMethodError;
  public readonly insertBefore: () => never = throwChildMethodError;
  public readonly removeChild: () => never = throwChildMethodError;
  public readonly resetTextContent: () => never = throwChildMethodError;
  readonly #session: Readonly<Session>;

  public constructor() {
    this.#session = { stopAudio: null };
  }

  public hide(): void {
    this.remove();
  }

  public mount(props: AudioProps): void {
    if (this.#session.stopAudio === null) {
      setSession(this.#session, 'stopAudio', playAudio(props));
    }
  }

  public remove(): void {
    this.#session.stopAudio?.();
    setSession(this.#session, 'stopAudio', null);
  }

  public unhide(props: AudioProps): void {
    this.mount(props);
  }

  public update(prevProps: AudioProps, nextProps: AudioProps): void {
    if (prevProps.loop === nextProps.loop && prevProps.src === nextProps.src && prevProps.volume === nextProps.volume) {
      return;
    }

    this.remove();
    this.mount(nextProps);
  }
}

export { AudioInstance };
