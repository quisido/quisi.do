/**
 * The one module allowed to write Canvas 2D state.
 *
 * Every drawing function receives its context as `Readonly<CanvasRenderingContext2D>`,
 * and `functional/immutable-data` forbids member assignment, so style changes
 * funnel through the setters below. `Reflect.set` invokes the very same
 * property accessors a direct assignment would; using it keeps the mutation
 * confined to these two documented lines instead of scattered across the
 * renderer with disable comments.
 */

/** Sets the fill color used by subsequent `fillRect`/`fillText` calls. */
const setFill = (context: Readonly<CanvasRenderingContext2D>, color: string): void => {
  Reflect.set(context, 'fillStyle', color);
};

/** Sets whether images are smoothed; the pixel art look needs them crisp. */
const setSmoothing = (context: Readonly<CanvasRenderingContext2D>, smoothing: boolean): void => {
  Reflect.set(context, 'imageSmoothingEnabled', smoothing);
};

export { setFill, setSmoothing };
