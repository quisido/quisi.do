export interface SelectionRange {
  readonly end: number;
  readonly start: number;
}

export interface ComboboxState {
  readonly activeOptionIndex: number;
  readonly expanded: boolean;
  readonly filterValue: string;
  readonly inputValue: string;
  readonly selectionRange: SelectionRange | null;
}

export type ComboboxAction =
  | Readonly<{ index: number; type: 'clamp' }>
  | Readonly<{ type: 'clear-selection' }>
  | Readonly<{ type: 'close' }>
  | Readonly<{ type: 'commit'; value: string }>
  | Readonly<{
      activeOption: string | undefined;
      filterValue: string;
      type: 'filter';
    }>
  | Readonly<{ index: number; type: 'highlight' }>
  | Readonly<{ activeOption: string; index: number; type: 'move' }>
  | Readonly<{ type: 'reset'; value: string }>
  | Readonly<{ expanded: boolean; type: 'toggle' }>
  | Readonly<{ type: 'unhighlight' }>;

export const INITIAL_ACTIVE_OPTION_INDEX = -1;

export const getFilteredOptions = (
  options: readonly string[],
  filterValue: string,
): readonly string[] => {
  if (filterValue.length === 0) {
    return options;
  }

  const filter: string = filterValue.toLocaleLowerCase();

  return options.filter((option: string): boolean =>
    option.toLocaleLowerCase().startsWith(filter),
  );
};

export const getActiveOptionId = (prefix: string, index: number): string =>
  `${prefix}-${String(index)}`;
