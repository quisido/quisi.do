type Stringifiable = boolean | null | number | string | StringifiableArray | StringifiableRecord;

type StringifiableArray = readonly Stringifiable[];

type StringifiableRecord = { readonly [K in string]?: Stringifiable | undefined };

export { type Stringifiable, type StringifiableArray, type StringifiableRecord };
