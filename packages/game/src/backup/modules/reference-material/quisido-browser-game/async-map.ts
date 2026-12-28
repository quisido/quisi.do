type AsyncMapCache<K extends string, V> = { readonly [P in K]?: V | undefined };

class AsyncMap<K extends string, V> {
  readonly #cache: AsyncMapCache<K, Promise<V> | V> = {};
  readonly #getter: (key: K) => Promise<V> | V;

  public constructor(getter: (key: K) => Promise<V>) {
    this.#getter = getter;
  }

  // eslint-disable-next-line sonarjs/function-return-type -- A cache hit returns the resolved value synchronously; a miss returns the Promise that is still loading.
  public get(key: K): Promise<V> | V {
    const cached: Promise<V> | V | undefined = Reflect.get(this.#cache, key);
    if (cached !== undefined) {
      return cached;
    }

    const value: Promise<V> | V = this.#getter(key);
    Reflect.set(this.#cache, key, value);
    if (value instanceof Promise) {
      // Cache the resolved value to make future calls synchronous.
      void this.#cacheResolvedValue(key, value);
    }

    return value;
  }

  async #cacheResolvedValue(key: K, value: Promise<V>): Promise<void> {
    const resolved: V = await value;
    Reflect.set(this.#cache, key, resolved);
  }
}

export { AsyncMap };
