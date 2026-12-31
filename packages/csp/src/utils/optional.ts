const hasKey = <K extends PropertyKey>(obj: object, key: K): obj is Record<K, unknown> => key in obj;

export default function optional<K extends PropertyKey, V>(
  obj: object,
  key: K,
  validator: (value: unknown) => value is V,
): obj is Record<K, V | undefined> {
  if (!hasKey(obj, key)) {
    return true;
  }

  return validator(obj[key]);
}
