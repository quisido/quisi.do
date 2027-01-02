import { type AudioProps } from './props.js';
import { SyncMap } from './sync-map.js';

const MAX_VOLUME_PERCENT = 100;

const mapSrcToHtmlAudioElement = (src: string): Readonly<HTMLAudioElement> => new Audio(src);

const HtmlAudioElements = new SyncMap<string, Readonly<HTMLAudioElement>>(mapSrcToHtmlAudioElement);

/**
 * HTML audio element properties are mutable, so writes funnel through
 * `Reflect.set`, invoking the very same property setters a plain assignment
 * would.
 */
const setAudioProperty = (
  element: Readonly<HTMLAudioElement>,
  property: 'currentTime' | 'loop' | 'volume',
  value: boolean | number,
): void => {
  Reflect.set(element, property, value);
};

const handlePlayError = (err: unknown): void => {
  // Ignore "play() failed because the user didn't interact with the document first" errors.
  if (err instanceof DOMException && err.name === 'NotAllowedError') {
    return;
  }

  window.console.error('Failed to play sound:', err);
};

const playElement = async (element: Readonly<HTMLAudioElement>): Promise<void> => {
  try {
    await element.play();
  } catch (err: unknown) {
    handlePlayError(err);
  }
};

const playAudio = ({ loop, src, volume }: AudioProps): VoidFunction => {
  const element: Readonly<HTMLAudioElement> = HtmlAudioElements.get(src);
  setAudioProperty(element, 'loop', loop);
  setAudioProperty(element, 'volume', volume / MAX_VOLUME_PERCENT);

  void playElement(element);

  return (): void => {
    element.pause();
    setAudioProperty(element, 'currentTime', 0);
  };
};

export { playAudio };
