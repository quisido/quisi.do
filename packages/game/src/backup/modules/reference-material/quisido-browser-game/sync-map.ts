type SyncMapCache<K extends string, V> = { readonly [P in K]?: V | undefined };

class SyncMap<K extends string, V> {
  readonly #cache: SyncMapCache<K, V> = {};
  readonly #getter: (key: K) => V;

  public constructor(getter: (key: K) => V) {
    this.#getter = getter;
  }

  public get(key: K): V {
    const value: V | undefined = Reflect.get(this.#cache, key);
    if (value !== undefined) {
      return value;
    }

    const newValue: V = this.#getter(key);
    Reflect.set(this.#cache, key, newValue);
    return newValue;
  }
}

export { SyncMap };
