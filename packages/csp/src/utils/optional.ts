const hasKey = <K extends number | string | symbol>(obj: object, key: K): obj is Record<K, unknown> => key in obj;

export function optional<K extends number | string | symbol, V>(
  obj: object,
  key: K,
  validator: (value: unknown) => value is V,
): obj is Record<K, V | undefined> {
  if (!hasKey(obj, key)) {
    return true;
  }

  const { [key]: value } = obj;
  return validator(value);
}
