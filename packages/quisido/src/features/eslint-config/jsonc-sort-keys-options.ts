interface JsoncSortKeysOrder {
  readonly keyPattern?: string | undefined;
  readonly order: JsoncSortKeysOrderOption;
}

interface JsoncSortKeysOrderOption {
  readonly type: 'asc' | 'desc';
}

export interface JsoncSortKeysOption {
  readonly allowLineSeparatedGroups?: boolean | undefined;
  readonly order: JsoncSortKeysOrderOption | readonly (JsoncSortKeysOrder | string)[];
  readonly pathPattern: string;
}
