import { type Instance } from '../quisido-reconciler/index.js';
import { type BrowserFamily } from './browser-family.js';
import { type BrowserTextInstance } from './browser-text-instance.js';
import { EMPTY_OFFSCREEN_CANVAS } from './empty-offscreen-canvas.js';
import { getImage } from './image-preloader.js';
import { type DrawImageProps, type DrawImageSource } from './props.js';

const isDiffSource = (first: DrawImageSource | undefined, second: DrawImageSource | undefined): boolean => {
  if (first === undefined && second === undefined) {
    return false;
  }

  if (first === undefined || second === undefined) {
    return true;
  }

  return first.height !== second.height || first.width !== second.width || first.x !== second.x || first.y !== second.y;
};

const resizeCanvasImageSource = (
  canvasImageSource: Readonly<CanvasImageSource>,
  {
    height: resizeHeight,
    quality: resizeQuality = 'high',
    source,
    width: resizeWidth,
  }: Omit<DrawImageProps, 'src' | 'x' | 'y'>,
): Promise<Readonly<CanvasImageSource>> => {
  const options: Readonly<ImageBitmapOptions> = { resizeHeight, resizeQuality, resizeWidth };

  if (source === undefined) {
    return window.createImageBitmap(canvasImageSource, options);
  }

  const { height, width, x, y } = source;
  return window.createImageBitmap(canvasImageSource, x, y, width, height, options);
};

const throwChildMethodError = (): never => {
  throw new Error('Images cannot have children.');
};

const mapPropsToCanvasImageSource = async ({
  height,
  quality,
  source,
  src,
  width,
}: Omit<DrawImageProps, 'x' | 'y'>): Promise<Readonly<CanvasImageSource>> => {
  const canvasImageSource: Readonly<CanvasImageSource> | Promise<Readonly<CanvasImageSource>> = getImage(src);

  if (!(canvasImageSource instanceof Promise)) {
    return resizeCanvasImageSource(canvasImageSource, { height, quality, source, width });
  }

  const loadedCanvasImageSource: Readonly<CanvasImageSource> = await canvasImageSource;
  return resizeCanvasImageSource(loadedCanvasImageSource, { height, quality, source, width });
};

/**
 * The instance's mutable state: the canvas image source resolves
 * asynchronously, coordinates and dimensions change on update, `hidden`
 * toggles, and render listeners subscribe and unsubscribe, so they live in
 * one session record.
 */
interface Session {
  readonly canvasImageSource: Readonly<CanvasImageSource> | Promise<Readonly<CanvasImageSource>>;
  readonly coordinates: readonly [number, number];
  readonly dimensions: readonly [number, number];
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

/** Notifies every subscribed listener that the instance needs repainting. */
const render = (session: Readonly<Session>): void => {
  for (const listener of session.renderCallbacks) {
    listener();
  }
};

/**
 * Resolves the canvas image source once the image loads. If a newer update
 * replaced the source meanwhile, this resolves into a no-op.
 */
const applyCanvasImageSource = async (
  session: Readonly<Session>,
  canvasImageSource: Promise<Readonly<CanvasImageSource>>,
): Promise<void> => {
  try {
    const resolvedCanvasImageSource: Readonly<CanvasImageSource> = await canvasImageSource;
    // If the canvas image changed since this Promise was initialized, bail.
    if (session.canvasImageSource !== canvasImageSource) {
      return;
    }

    setSession(session, 'canvasImageSource', resolvedCanvasImageSource);
  } catch {
    // If the canvas image changed since this Promise was initialized, bail.
    if (session.canvasImageSource !== canvasImageSource) {
      return;
    }

    setSession(session, 'canvasImageSource', EMPTY_OFFSCREEN_CANVAS);
  } finally {
    render(session);
  }
};

const createSession = ({ height, quality, source, src, width, x, y }: DrawImageProps): Session => {
  const canvasImageSource: Promise<Readonly<CanvasImageSource>> = mapPropsToCanvasImageSource({
    height,
    quality,
    source,
    src,
    width,
  });

  const session: Session = {
    canvasImageSource,
    coordinates: [x, y],
    dimensions: [width, height],
    hidden: false,
    renderCallbacks: new Set(),
  };

  void applyCanvasImageSource(session, canvasImageSource);
  return session;
};

class DrawImageInstance implements Instance<DrawImageProps, BrowserTextInstance, BrowserFamily> {
  public readonly appendChild: () => never = throwChildMethodError;
  public readonly insertBefore: () => never = throwChildMethodError;
  public readonly removeChild: () => never = throwChildMethodError;
  readonly #session: Readonly<Session>;

  public constructor(props: DrawImageProps) {
    this.#session = createSession(props);
  }

  public get canvasImageSource(): Readonly<CanvasImageSource> {
    const { canvasImageSource, hidden } = this.#session;
    if (hidden || canvasImageSource instanceof Promise) {
      return EMPTY_OFFSCREEN_CANVAS;
    }

    return canvasImageSource;
  }

  public get coordinates(): readonly [number, number] {
    return this.#session.coordinates;
  }

  public get dimensions(): readonly [number, number] {
    return this.#session.dimensions;
  }

  public get height(): number {
    const [, height] = this.#session.dimensions;
    return height;
  }

  public hide(): void {
    setSession(this.#session, 'hidden', true);
    render(this.#session);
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

  public unhide(): void {
    setSession(this.#session, 'hidden', false);
    render(this.#session);
  }

  // Delay the commit via `maySuspendCommit` until the image has loaded.
  public update(prevProps: DrawImageProps, { height, quality, source, src, width, x, y }: DrawImageProps): void {
    if (
      prevProps.height !== height ||
      prevProps.quality !== quality ||
      prevProps.source !== source ||
      prevProps.src !== src ||
      prevProps.width !== width ||
      isDiffSource(prevProps.source, source)
    ) {
      const canvasImageSource: Promise<Readonly<CanvasImageSource>> = mapPropsToCanvasImageSource({
        height,
        quality,
        source,
        src,
        width,
      });
      setSession(this.#session, 'canvasImageSource', canvasImageSource);
      void applyCanvasImageSource(this.#session, canvasImageSource);
    }

    setSession(this.#session, 'coordinates', [x, y]);
    setSession(this.#session, 'dimensions', [width, height]);

    /**
     * Render immediately to remove the previous the current image, even if
     * the new image has not loaded yet.
     */
    render(this.#session);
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

export { DrawImageInstance };
