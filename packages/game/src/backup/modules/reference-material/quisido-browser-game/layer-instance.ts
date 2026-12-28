import { type Instance } from '../quisido-reconciler/index.js';
import { type BrowserFamily } from './browser-family.js';
import { type BrowserTextInstance } from './browser-text-instance.js';
import { type DrawImageInstance } from './draw-image-instance.js';
import { EMPTY_OFFSCREEN_CANVAS } from './empty-offscreen-canvas.js';
import { insertChild } from './insert-child.js';
import { isRenderableInstance } from './is-renderable-instance.js';
import { mapOffscreenCanvasTo2DRenderingContext } from './map-offscreen-canvas-to-2d-rendering-context.js';
import { noop } from './noop.js';
import { type LayerProps } from './props.js';
import { Tuple } from './tuple.js';

/**
 * The instance's mutable state: the children list changes as the reconciler
 * appends, inserts, and removes children, coordinates and dimensions change on
 * update, `hidden` toggles, and render listeners subscribe and unsubscribe, so
 * they live in one session record.
 */
interface Session {
  readonly children: ReadonlyArray<BrowserFamily | BrowserTextInstance>;
  readonly coordinates: Tuple<number>;
  readonly dimensions: Tuple<number>;
  readonly hidden: boolean;
  readonly renderCallbacks: ReadonlySet<VoidFunction>;
}

/**
 * Every write to the session funnels through `Reflect.set`, invoking the very
 * same property setter a plain assignment would.
 */
const setSession = (session: Readonly<Session>, key: keyof Session, value: unknown): void => {
  Reflect.set(session, key, value);
};

class LayerInstance implements Instance<LayerProps, BrowserTextInstance, BrowserFamily> {
  readonly #handleError: (error: Readonly<Error>) => void;
  readonly #offscreenCanvas: Readonly<OffscreenCanvas>;
  readonly #renderingContext: Readonly<OffscreenCanvasRenderingContext2D>;
  readonly #renderUnsubscriptions = new WeakMap<DrawImageInstance | LayerInstance, VoidFunction>();
  readonly #session: Readonly<Session>;

  public constructor({ height, width, x, y }: LayerProps, onError?: ((error: Readonly<Error>) => void) | undefined) {
    const offscreenCanvas: Readonly<OffscreenCanvas> = new OffscreenCanvas(width, height);

    this.#handleError = onError ?? noop;
    this.#offscreenCanvas = offscreenCanvas;
    this.#renderingContext = mapOffscreenCanvasTo2DRenderingContext(offscreenCanvas);
    this.#session = {
      children: [],
      coordinates: new Tuple(x, y),
      dimensions: new Tuple(width, height),
      hidden: false,
      renderCallbacks: new Set(),
    };
  }

  public appendChild(instance: BrowserFamily | BrowserTextInstance): void {
    setSession(this.#session, 'children', insertChild(this.#session.children, instance));
    if (!isRenderableInstance(instance)) {
      return;
    }

    this.#subscribeToRender(instance);
    this.#renderOffscreen();
  }

  public get canvasImageSource(): Readonly<CanvasImageSource> {
    if (this.#session.hidden) {
      return EMPTY_OFFSCREEN_CANVAS;
    }

    return this.#offscreenCanvas;
  }

  public clear(): void {
    // this.#renderingContext.save();
    // this.#renderingContext.resetTransform();
    this.#renderingContext.clearRect(0, 0, this.#renderingContext.canvas.width, this.#renderingContext.canvas.height);
    // this.#renderingContext.restore();
  }

  #drawImage(image: Readonly<CanvasImageSource>, x: number, y: number, width: number, height: number): void {
    this.#renderingContext.drawImage(image, x, y, width, height);
  }

  public get height(): number {
    const [, height] = this.#session.dimensions;
    return height;
  }

  public hide(): void {
    setSession(this.#session, 'hidden', true);
    this.#renderOffscreen();
  }

  public insertBefore(
    instance: BrowserFamily | BrowserTextInstance,
    beforeChild: BrowserFamily | BrowserTextInstance,
  ): void {
    setSession(this.#session, 'children', insertChild(this.#session.children, instance, beforeChild));
    if (!isRenderableInstance(instance)) {
      return;
    }

    this.#subscribeToRender(instance);
    this.#renderOffscreen();
  }

  public onRender(listener: VoidFunction): VoidFunction {
    setSession(this.#session, 'renderCallbacks', new Set([...this.#session.renderCallbacks, listener]));

    return (): void => {
      setSession(
        this.#session,
        'renderCallbacks',
        new Set([...this.#session.renderCallbacks].filter((each) => each !== listener)),
      );
    };
  }

  public removeChild(instance: BrowserFamily | BrowserTextInstance): void {
    setSession(
      this.#session,
      'children',
      this.#session.children.filter((each) => each !== instance),
    );

    if (!isRenderableInstance(instance)) {
      return;
    }

    this.#unsubscribeFromRender(instance);
    this.#renderOffscreen();
  }

  readonly #renderOffscreen = (): void => {
    this.clear();

    const [width, height] = this.#session.dimensions;
    Reflect.set(this.#offscreenCanvas, 'height', height);
    Reflect.set(this.#offscreenCanvas, 'width', width);

    for (const child of this.#session.children) {
      if (!isRenderableInstance(child)) {
        continue;
      }

      const { canvasImageSource, height: imageHeight, width: imageWidth, x, y } = child;
      this.#drawImage(canvasImageSource, x, y, imageWidth, imageHeight);
    }

    for (const listener of this.#session.renderCallbacks) {
      listener();
    }
  };

  #subscribeToRender(instance: DrawImageInstance | LayerInstance): void {
    if (this.#renderUnsubscriptions.has(instance)) {
      return;
    }

    const unsubscribe = instance.onRender(this.#renderOffscreen);
    this.#renderUnsubscriptions.set(instance, unsubscribe);
  }

  public unhide(): void {
    setSession(this.#session, 'hidden', false);
    this.#renderOffscreen();
  }

  #unsubscribeFromRender(instance: DrawImageInstance | LayerInstance): void {
    const unsubscribe: VoidFunction | undefined = this.#renderUnsubscriptions.get(instance);

    // This should never happen, so we emit an error for monitoring.
    if (typeof unsubscribe === 'undefined') {
      this.#handleError(new Error('Layer is not subscribed to instance', { cause: instance }));
      return;
    }

    this.#renderUnsubscriptions.delete(instance);
    unsubscribe();
  }

  public update(_prevProps: LayerProps, { height, width, x, y }: LayerProps): void {
    setSession(this.#session, 'coordinates', new Tuple(x, y));
    setSession(this.#session, 'dimensions', new Tuple(width, height));
    this.#renderOffscreen();
  }

  public get width(): number {
    const [width] = this.#session.dimensions;
    return width;
  }

  public get x(): number {
    const [x] = this.#session.coordinates;
    return x;
  }

  public get y(): number {
    const [, y] = this.#session.coordinates;
    return y;
  }
}

export { LayerInstance };
