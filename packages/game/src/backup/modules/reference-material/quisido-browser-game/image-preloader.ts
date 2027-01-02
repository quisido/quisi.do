import { AsyncMap } from './async-map.js';
import { EMPTY_OFFSCREEN_CANVAS } from './empty-offscreen-canvas.js';
import { SyncMap } from './sync-map.js';

const createHtmlImageElement = (src: string): Readonly<HTMLImageElement> => {
  const element: Readonly<HTMLImageElement> = window.document.createElement('img');
  element.setAttribute('src', src);
  return element;
};

const loadImage = (image: Readonly<HTMLImageElement>): Promise<Readonly<HTMLImageElement>> => {
  return new Promise((resolve, reject): void => {
    image.addEventListener('load', (): void => {
      resolve(image);
    });
    image.addEventListener('error', (event: Readonly<ErrorEvent>): void => {
      reject(new Error(event.message));
    });
  });
};

const HtmlImageElements = new SyncMap(createHtmlImageElement);

const mapSrcToCanvasImageSource = async (src: string): Promise<Readonly<CanvasImageSource>> => {
  const element: Readonly<HTMLImageElement> = HtmlImageElements.get(src);
  try {
    await loadImage(element);
    return await window.createImageBitmap(element);
  } catch (err: unknown) {
    window.console.error('Failed to load image:', src, err);
    return EMPTY_OFFSCREEN_CANVAS;
  }
};

const IMAGE_PRELOADER = new AsyncMap(mapSrcToCanvasImageSource);

const getImage = (src: string): Readonly<CanvasImageSource> | Promise<Readonly<CanvasImageSource>> => {
  return IMAGE_PRELOADER.get(src);
};

const startLoading = async (src: string): Promise<void> => {
  await IMAGE_PRELOADER.get(src);
};

const preloadImage = (src: string): void => {
  void startLoading(src);
};

const preloadImages = (...srcs: readonly string[]): void => {
  srcs.forEach(preloadImage);
};

export { getImage, preloadImage, preloadImages };
