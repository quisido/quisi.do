/**
 * Loads the placeholder sprite PNGs from `assets/`.
 *
 * Every file is optional: if one is missing the renderer falls back to simple
 * shapes so the game always boots. Drop in replacement art with the same file
 * name (see `assets/CREDITS.md`) to swap the placeholders out.
 */

/** Every sprite the renderer knows how to draw. */
type SpriteName = 'pikachu' | 'surfboard' | 'cloud-a' | 'cloud-b' | 'palm' | 'pikachu-head';

/** The loaded sprites keyed by name; missing files simply never appear. */
type SpriteSheet = ReadonlyMap<SpriteName, HTMLImageElement>;

const NAMES: readonly SpriteName[] = ['pikachu', 'surfboard', 'cloud-a', 'cloud-b', 'palm', 'pikachu-head'];

/** Directory of the sprite PNGs, relative to the built bundle. */
const SPRITE_DIRECTORY: string = '../assets/';

const SPRITE_SUFFIX: string = '.png';

/** Loads one sprite; the promise rejects when the file is missing. */
const loadImage = async (name: SpriteName): Promise<HTMLImageElement> =>
  new Promise((resolve, reject): void => {
    const image: Readonly<HTMLImageElement> = window.document.createElement('img');

    image.addEventListener('load', (): void => {
      resolve(image);
    });
    image.addEventListener('error', (): void => {
      reject(new Error(`Failed to load sprite: ${SPRITE_DIRECTORY}${name}${SPRITE_SUFFIX}`));
    });

    image.setAttribute('src', new URL(`${SPRITE_DIRECTORY}${name}${SPRITE_SUFFIX}`, import.meta.url).toString());
  });

/** Loads every sprite that exists; failures are skipped, never fatal. */
const loadSprites = async (): Promise<SpriteSheet> => {
  const results: ReadonlyArray<PromiseSettledResult<HTMLImageElement>> = await Promise.allSettled(NAMES.map(loadImage));

  const loaded: ReadonlyArray<readonly [SpriteName, HTMLImageElement]> = results.flatMap(
    (
      result: Readonly<PromiseSettledResult<HTMLImageElement>>,
      index: number,
    ): ReadonlyArray<readonly [SpriteName, HTMLImageElement]> => {
      const name = NAMES.at(index);

      if (result.status === 'fulfilled' && name !== undefined) {
        return [[name, result.value]];
      }

      return [];
    },
  );

  return new Map<SpriteName, HTMLImageElement>(loaded);
};

export { loadSprites, type SpriteName, type SpriteSheet };
