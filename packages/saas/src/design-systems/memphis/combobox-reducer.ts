import type {
  ComboboxAction,
  ComboboxState,
  SelectionRange,
} from './combobox-state.js';
import { INITIAL_ACTIVE_OPTION_INDEX } from './combobox-state.js';

const isExactMatch = (filterValue: string, activeOption: string): boolean =>
  filterValue.length === 0 || filterValue === activeOption;

const getHighlightIndex = (exact: boolean): number => {
  if (exact) {
    return INITIAL_ACTIVE_OPTION_INDEX;
  }

  return 0;
};

const getInputValue = (
  exact: boolean,
  activeOption: string,
  filterValue: string,
): string => {
  if (exact) {
    return filterValue;
  }

  return activeOption;
};

const getAutofillRange = (
  exact: boolean,
  activeOption: string,
  filterValue: string,
): SelectionRange | null => {
  if (exact) {
    return null;
  }

  return { end: activeOption.length, start: filterValue.length };
};

const getFilterState = (
  state: ComboboxState,
  activeOption: string | undefined,
  filterValue: string,
): ComboboxState => {
  if (activeOption === undefined) {
    return {
      activeOptionIndex: INITIAL_ACTIVE_OPTION_INDEX,
      expanded: false,
      filterValue,
      inputValue: filterValue,
      selectionRange: null,
    };
  }

  const exact: boolean = isExactMatch(filterValue, activeOption);

  return {
    ...state,
    activeOptionIndex: getHighlightIndex(exact),
    expanded: filterValue.length > 0,
    filterValue,
    inputValue: getInputValue(exact, activeOption, filterValue),
    selectionRange: getAutofillRange(exact, activeOption, filterValue),
  };
};

const getHighlightState = (
  state: ComboboxState,
  index: number,
): ComboboxState => ({ ...state, activeOptionIndex: index });

const getMoveState = (
  state: ComboboxState,
  activeOption: string,
  index: number,
): ComboboxState => ({
  activeOptionIndex: index,
  expanded: true,
  filterValue: state.filterValue,
  inputValue: activeOption,
  selectionRange: { end: activeOption.length, start: activeOption.length },
});

const getResetState = (state: ComboboxState, value: string): ComboboxState => ({
  ...state,
  activeOptionIndex: INITIAL_ACTIVE_OPTION_INDEX,
  expanded: false,
  filterValue: value,
  inputValue: value,
  selectionRange: null,
});

const getPatchState = (
  state: ComboboxState,
  action: PatchAction,
): ComboboxState => {
  if (action.type === 'commit') {
    return {
      activeOptionIndex: INITIAL_ACTIVE_OPTION_INDEX,
      expanded: false,
      filterValue: action.value,
      inputValue: action.value,
      selectionRange: null,
    };
  }

  if (action.type === 'clamp') {
    return { ...state, activeOptionIndex: action.index };
  }

  if (action.type === 'clear-selection') {
    return { ...state, selectionRange: null };
  }

  return {
    ...state,
    activeOptionIndex: INITIAL_ACTIVE_OPTION_INDEX,
    expanded: false,
  };
};

const PATCH_TYPES: ReadonlySet<string> = new Set([
  'clamp',
  'clear-selection',
  'close',
  'commit',
]);

type PatchAction =
  | Extract<ComboboxAction, { type: 'close' }>
  | Extract<ComboboxAction, { type: 'clamp' }>
  | Extract<ComboboxAction, { type: 'clear-selection' }>
  | Extract<ComboboxAction, { type: 'commit' }>;

const isPatchAction = (action: ComboboxAction): action is PatchAction =>
  PATCH_TYPES.has(action.type);

const comboboxReducer = (
  state: ComboboxState,
  action: ComboboxAction,
): ComboboxState => {
  if (isPatchAction(action)) {
    return getPatchState(state, action);
  }

  switch (action.type) {
    case 'filter': {
      return getFilterState(state, action.activeOption, action.filterValue);
    }

    case 'highlight': {
      return getHighlightState(state, action.index);
    }

    case 'move': {
      return getMoveState(state, action.activeOption, action.index);
    }

    case 'reset': {
      return getResetState(state, action.value);
    }

    case 'toggle': {
      return { ...state, expanded: action.expanded };
    }

    case 'unhighlight': {
      return { ...state, activeOptionIndex: INITIAL_ACTIVE_OPTION_INDEX };
    }
  }
};

export { comboboxReducer };
