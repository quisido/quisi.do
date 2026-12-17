import type {
  ChangeEvent,
  KeyboardEvent,
  MouseEvent,
  ReactElement,
} from 'react';
import type { ComboboxProps } from '../core/combobox-props.js';
import classes from './combobox.module.scss';
import { handleComboboxKeyDown } from './combobox-key-nav.js';
import type { ComboboxState } from './combobox-state.js';
import { getActiveOptionId, getFilteredOptions } from './combobox-state.js';
import type { ComboboxView } from './use-combobox.js';

interface ComboboxPartProps {
  readonly props: ComboboxProps;
  readonly view: ComboboxView;
}

const applyFilter = (
  props: ComboboxProps,
  view: ComboboxView,
  filterValue: string,
): void => {
  const activeOption: string | undefined = getFilteredOptions(
    props.options,
    filterValue,
  ).at(0);

  view.dispatch({ activeOption, filterValue, type: 'filter' });
};

const getActiveDescendant = (
  filteredOptions: readonly string[],
  optionIdPrefix: string,
  state: ComboboxState,
): string | undefined => {
  if (
    !state.expanded ||
    filteredOptions.length === 0 ||
    state.activeOptionIndex < 0
  ) {
    return undefined;
  }

  return getActiveOptionId(optionIdPrefix, state.activeOptionIndex);
};

const getListboxVisible = (
  state: ComboboxState,
  optionCount: number,
): boolean => state.expanded && optionCount > 0;

const handleInputKeyDown = (
  event: KeyboardEvent<HTMLInputElement>,
  props: ComboboxProps,
  view: ComboboxView,
): void => {
  if (!view.interactive) {
    return;
  }

  handleComboboxKeyDown(event, {
    commit: view.commitValue,
    dispatch: view.dispatch,
    filteredOptions: view.filteredOptions,
    state: view.state,
    value: props.value,
  });
};

export const ComboboxInput = ({
  props,
  view,
}: ComboboxPartProps): ReactElement => {
  const { disabled, readOnly } = props;
  const { dispatch, filteredOptions, ids, inputRef, interactive, state } = view;

  return (
    <input
      aria-activedescendant={getActiveDescendant(
        filteredOptions,
        ids.optionIdPrefix,
        state,
      )}
      aria-autocomplete="both"
      aria-controls={ids.listBoxId}
      aria-expanded={getListboxVisible(state, filteredOptions.length)}
      className={classes['combobox']}
      disabled={disabled}
      id={ids.inputId}
      onBlur={(): void => {
        dispatch({ type: 'close' });
      }}
      onChange={(event: ChangeEvent<HTMLInputElement>): void => {
        applyFilter(props, view, event.currentTarget.value);
      }}
      onClick={(): void => {
        if (interactive && filteredOptions.length > 0) {
          dispatch({ expanded: true, type: 'toggle' });
        }
      }}
      onFocus={(): void => {
        dispatch({ type: 'unhighlight' });
      }}
      onKeyDown={(event: KeyboardEvent<HTMLInputElement>): void => {
        handleInputKeyDown(event, props, view);
      }}
      readOnly={readOnly}
      ref={inputRef}
      role="combobox"
      type="text"
      value={state.inputValue}
    />
  );
};

export const ComboboxListbox = ({
  props,
  view,
}: ComboboxPartProps): ReactElement => {
  const { disabled, readOnly } = props;
  const { dispatch, filteredOptions, ids, inputRef, listBoxRef, state } = view;

  return (
    <ul
      aria-disabled={disabled}
      aria-labelledby={ids.labelId}
      aria-readonly={readOnly}
      className={classes['listbox']}
      hidden={!getListboxVisible(state, filteredOptions.length)}
      id={ids.listBoxId}
      ref={listBoxRef}
      role="listbox"
    >
      {filteredOptions.map((option: string, index: number): ReactElement => (
        <li
          aria-selected={index === state.activeOptionIndex}
          className={classes['option']}
          data-option-index={String(index)}
          id={getActiveOptionId(ids.optionIdPrefix, index)}
          key={option}
          onClick={(): void => {
            view.commitValue(option);
            inputRef.current?.focus();
          }}
          onMouseDown={(event: MouseEvent<HTMLLIElement>): void => {
            event.preventDefault();
          }}
          onPointerEnter={(): void => {
            dispatch({ index, type: 'highlight' });
          }}
          role="option"
        >
          {option}
        </li>
      ))}
    </ul>
  );
};
