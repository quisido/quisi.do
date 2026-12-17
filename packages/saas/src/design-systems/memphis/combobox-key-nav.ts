import type { KeyboardEvent } from 'react';
import type { ComboboxAction, ComboboxState } from './combobox-state.js';
import { INITIAL_ACTIVE_OPTION_INDEX } from './combobox-state.js';

interface ComboboxKeyHandlerContext {
  readonly commit: (value: string) => void;
  readonly dispatch: (action: ComboboxAction) => void;
  readonly filteredOptions: readonly string[];
  readonly state: ComboboxState;
  readonly value: string;
}

type ComboboxKeyHandler = (
  event: KeyboardEvent<HTMLInputElement>,
  context: ComboboxKeyHandlerContext,
) => void;

const getNextOptionIndex = (
  activeOptionIndex: number,
  offset: number,
  optionCount: number,
): number => {
  if (activeOptionIndex === INITIAL_ACTIVE_OPTION_INDEX) {
    if (offset > 0) {
      return 0;
    }

    return optionCount - 1;
  }

  return (activeOptionIndex + offset + optionCount) % optionCount;
};

const getVisibleOption = (
  filteredOptions: readonly string[],
  state: ComboboxState,
): string | undefined => {
  if (!state.expanded || filteredOptions.length === 0) {
    return undefined;
  }

  return filteredOptions.at(state.activeOptionIndex);
};

const handleMoveKey = (
  event: KeyboardEvent<HTMLInputElement>,
  context: ComboboxKeyHandlerContext,
  offset: number,
): void => {
  const { filteredOptions, state } = context;
  if (filteredOptions.length === 0) {
    return;
  }

  event.preventDefault();

  const index: number = getNextOptionIndex(
    state.activeOptionIndex,
    offset,
    filteredOptions.length,
  );
  const activeOption: string = filteredOptions.at(index) ?? '';

  context.dispatch({ activeOption, index, type: 'move' });
};

const handleEnterKey: ComboboxKeyHandler = (event, context) => {
  const activeOption: string | undefined = getVisibleOption(
    context.filteredOptions,
    context.state,
  );

  if (activeOption === undefined) {
    return;
  }

  event.preventDefault();
  context.commit(activeOption);
};

const handleEscapeKey: ComboboxKeyHandler = (event, context) => {
  event.preventDefault();
  context.dispatch({ type: 'reset', value: context.value });
};

const handleTabKey: ComboboxKeyHandler = (_event, context) => {
  const activeOption: string | undefined = getVisibleOption(
    context.filteredOptions,
    context.state,
  );

  if (activeOption === undefined) {
    return;
  }

  context.commit(activeOption);
};

const KEY_HANDLERS: ReadonlyMap<string, ComboboxKeyHandler> = new Map([
  [
    'ArrowDown',
    (event, context) => {
      handleMoveKey(event, context, 1);
    },
  ],
  [
    'ArrowUp',
    (event, context) => {
      handleMoveKey(event, context, -1);
    },
  ],
  ['Enter', handleEnterKey],
  ['Escape', handleEscapeKey],
  ['Tab', handleTabKey],
]);

const handleComboboxKeyDown = (
  event: KeyboardEvent<HTMLInputElement>,
  context: ComboboxKeyHandlerContext,
): void => {
  const handler: ComboboxKeyHandler | undefined = KEY_HANDLERS.get(event.key);

  if (handler !== undefined) {
    handler(event, context);
  }
};

export { type ComboboxKeyHandlerContext, handleComboboxKeyDown };
