import type { Dispatch, RefObject } from 'react';
import { useEffect, useMemo, useReducer, useRef } from 'react';
import type { ComboboxProps } from '../core/combobox-props.js';
import useId from '../core/use-id.js';
import { comboboxReducer } from './combobox-reducer.js';
import type { ComboboxAction, ComboboxState } from './combobox-state.js';
import {
  getFilteredOptions,
  INITIAL_ACTIVE_OPTION_INDEX,
} from './combobox-state.js';

interface ComboboxIds {
  readonly inputId: string;
  readonly labelId: string;
  readonly listBoxId: string;
  readonly optionIdPrefix: string;
}

export interface ComboboxView {
  readonly commitValue: (value: string) => void;
  readonly dispatch: Dispatch<ComboboxAction>;
  readonly filteredOptions: readonly string[];
  readonly ids: ComboboxIds;
  readonly inputRef: RefObject<HTMLInputElement | null>;
  readonly interactive: boolean;
  readonly listBoxRef: RefObject<HTMLUListElement | null>;
  readonly rootRef: RefObject<HTMLDivElement | null>;
  readonly state: ComboboxState;
}

interface ComboboxSyncContext {
  readonly dispatch: Dispatch<ComboboxAction>;
  readonly filteredOptions: readonly string[];
  readonly inputRef: RefObject<HTMLInputElement | null>;
  readonly listBoxRef: RefObject<HTMLUListElement | null>;
  readonly state: ComboboxState;
  readonly value: string;
}

const useComboboxSync = (context: ComboboxSyncContext): void => {
  const { dispatch, filteredOptions, inputRef, listBoxRef, state, value } =
    context;

  useEffect((): void => {
    dispatch({ type: 'reset', value });
  }, [dispatch, value]);

  useEffect((): void => {
    if (filteredOptions.length === 0) {
      if (state.expanded || state.activeOptionIndex >= 0) {
        dispatch({ type: 'close' });
      }

      return;
    }

    if (state.activeOptionIndex >= filteredOptions.length) {
      dispatch({ index: filteredOptions.length - 1, type: 'clamp' });
    }
  }, [dispatch, filteredOptions, state.activeOptionIndex, state.expanded]);

  useEffect((): void => {
    const { selectionRange } = state;
    if (selectionRange === null || inputRef.current === null) {
      return;
    }

    inputRef.current.setSelectionRange(
      selectionRange.start,
      selectionRange.end,
    );
    dispatch({ type: 'clear-selection' });
  }, [dispatch, inputRef, state]);

  useEffect((): void => {
    if (!state.expanded || state.activeOptionIndex < 0) {
      return;
    }

    const option: HTMLElement | null | undefined =
      listBoxRef.current?.querySelector(
        `[data-option-index="${String(state.activeOptionIndex)}"]`,
      );

    option?.scrollIntoView({ block: 'nearest' });
  }, [listBoxRef, state]);
};

const getInitialState = (value: string): ComboboxState => ({
  activeOptionIndex: INITIAL_ACTIVE_OPTION_INDEX,
  expanded: false,
  filterValue: value,
  inputValue: value,
  selectionRange: null,
});

export const useCombobox = (props: ComboboxProps): ComboboxView => {
  const {
    disabled = false,
    onChange,
    options,
    readOnly = false,
    value,
  } = props;
  const ids: ComboboxIds = {
    inputId: useId(),
    labelId: useId(),
    listBoxId: useId(),
    optionIdPrefix: useId(),
  };
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listBoxRef = useRef<HTMLUListElement>(null);
  const [state, dispatch] = useReducer(comboboxReducer, value, getInitialState);
  const filteredOptions: readonly string[] = useMemo(
    (): readonly string[] => getFilteredOptions(options, state.filterValue),
    [options, state.filterValue],
  );

  useComboboxSync({
    dispatch,
    filteredOptions,
    inputRef,
    listBoxRef,
    state,
    value,
  });

  const commitValue = (nextValue: string): void => {
    dispatch({ type: 'commit', value: nextValue });
    onChange(nextValue);
  };

  return {
    commitValue,
    dispatch,
    filteredOptions,
    ids,
    inputRef,
    interactive: !disabled && !readOnly,
    listBoxRef,
    rootRef,
    state,
  };
};
