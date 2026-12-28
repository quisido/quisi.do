const CANVAS_RENDERING_CONTEXT_2D_SETTINGS: Readonly<CanvasRenderingContext2DSettings> = {
  alpha: true,
  colorSpace: 'display-p3',
  // Research whether this should be true or false: which has better
  // performance when we render 60fps?
  desynchronized: true,
  willReadFrequently: false,
};

const mapOffscreenCanvasTo2DRenderingContext = (
  canvas: Readonly<OffscreenCanvas>,
): Readonly<OffscreenCanvasRenderingContext2D> => {
  const renderingContext: Readonly<OffscreenCanvasRenderingContext2D> | null = canvas.getContext(
    '2d',
    CANVAS_RENDERING_CONTEXT_2D_SETTINGS,
  );

  if (renderingContext === null) {
    throw new Error('Offscreen canvas does not have a 2D rendering context.', { cause: canvas });
  }

  return renderingContext;
};

export { mapOffscreenCanvasTo2DRenderingContext };
