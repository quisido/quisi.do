import { type ReactNode } from 'react';
import { QuisidoReconciler } from '../quisido-reconciler/index.js';
import { AudioInstance } from './audio-instance.js';
import { BrowserContainer } from './browser-container.js';
import { type BrowserFamily } from './browser-family.js';
import { BrowserTextInstance } from './browser-text-instance.js';
import { DrawImageInstance } from './draw-image-instance.js';
import { LayerInstance } from './layer-instance.js';
import { type DrawImageProps, type LayerProps, type Props, type TextProps } from './props.js';
import { TextInstance } from './text-instance.js';
import { Type } from './type.js';

const cancelTimeout = (id: number): void => {
  window.clearTimeout(id);
};

const createInstance = <T extends Type>(type: T, props: Props[T]): BrowserFamily => {
  switch (type) {
    case Type.Audio:
      return new AudioInstance();
    case Type.DrawImage:
      // eslint-disable-next-line @typescript-eslint/consistent-type-assertions, @typescript-eslint/no-unsafe-type-assertion -- TypeScript does not narrow the generic `props` parameter inside switch cases.
      return new DrawImageInstance(props as DrawImageProps);
    case Type.Layer:
      // eslint-disable-next-line @typescript-eslint/consistent-type-assertions, @typescript-eslint/no-unsafe-type-assertion -- TypeScript does not narrow the generic `props` parameter inside switch cases.
      return new LayerInstance(props as LayerProps);
    case Type.Text:
      // eslint-disable-next-line @typescript-eslint/consistent-type-assertions, @typescript-eslint/no-unsafe-type-assertion -- TypeScript does not narrow the generic `props` parameter inside switch cases.
      return new TextInstance(props as TextProps);
  }
};

const createTextInstance = (text: string): BrowserTextInstance => new BrowserTextInstance(text);

const maySuspendCommit = <T extends Type>(type: T, _props: Props[T]): boolean => {
  switch (type) {
    case Type.Audio:
    case Type.DrawImage:
    case Type.Layer:
    case Type.Text:
      return false;
  }
};

const scheduleMicrotask = (fn: VoidFunction): void => {
  window.queueMicrotask(fn);
};

const scheduleTimeout = (fn: (...args: readonly unknown[]) => unknown, delay?: number | undefined): number =>
  window.setTimeout(fn, delay);

const shouldSetTextContent = (type: Type): boolean => type === Type.Text;

class BrowserReconciler extends QuisidoReconciler<Type, Props, BrowserTextInstance, BrowserFamily, BrowserContainer> {
  readonly #containers = new WeakMap<HTMLCanvasElement, BrowserContainer>();

  public constructor() {
    super({
      cancelTimeout,
      createInstance,
      createTextInstance,
      maySuspendCommit,
      scheduleMicrotask,
      scheduleTimeout,
      shouldSetTextContent,
    });
  }

  #getContainer(canvas: Readonly<HTMLCanvasElement>): BrowserContainer {
    const container: BrowserContainer | undefined = this.#containers.get(canvas);
    if (typeof container !== 'undefined') {
      return container;
    }

    const newContainer = new BrowserContainer(canvas);
    this.#containers.set(canvas, newContainer);
    return newContainer;
  }

  public render(
    element: Readonly<ReactNode>,
    canvas: Readonly<HTMLCanvasElement>,
    onError: (error: Readonly<Error>) => void,
    onComplete?: (() => void) | undefined,
  ): void {
    this.update(element, this.#getContainer(canvas), onError, onComplete);
  }
}

export { BrowserReconciler };
