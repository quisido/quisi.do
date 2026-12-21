import type {
  ChangeEvent,
  FocusEvent,
  KeyboardEvent,
  MouseEvent,
  ReactElement,
} from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ComboboxProps } from '../core/combobox-props.js';
import useId from '../core/use-id.js';
import classes from './combobox.module.scss';
import {
  useActiveOptionScroll,
  useClampedActiveOptionIndex,
  useOutsidePointerDown,
} from './combobox-effects.js';
import { filterOptions } from './combobox-filter.js';
import { handleComboboxKeyDown } from './combobox-key-nav.js';
import { ComboboxOption, ComboboxToggleIcon } from './combobox-parts.js';

/**
 * A combobox is an input that controls another element, such as a list box or
 * grid, that can dynamically pop up to help the user set the value of the
 * input.
 * A combobox functionally combines a named input field with the ability to
 * assist value selection via a supplementary popup element. A combobox input is
 * a single-line text field that supports editing and typing.
 * The initial state of a combobox is collapsed. In the collapsed state, only
 * the combobox element and a separate, optional popup control button are
 * visible. A combobox is said to be expanded when both the combobox element
 * showing its current value and its associated popup element are visible.
 * @see {@link https://www.w3.org/WAI/ARIA/apg/patterns/combobox/ | Combobox pattern}
 * @see {@link https://w3c.github.io/aria/#combobox | WAI-ARIA `combobox` role}
 */
export default function Combobox({
  disabled = false,
  label,
  onChange,
  options,
  readOnly = false,
  value,
}: ComboboxProps): ReactElement {
  const inputId: string = useId();
  const labelId: string = useId();
  const listBoxId: string = useId();
  const optionIdPrefix: string = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<Array<HTMLLIElement | null>>([]);
  const selectionRangeRef = useRef<{ end: number; start: number } | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const [filterValue, setFilterValue] = useState(value);
  const [activeOptionIndex, setActiveOptionIndex] = useState(-1);
  const filteredOptions: readonly string[] = filterOptions(
    options,
    filterValue,
  );
  const activeOption: string | undefined = filteredOptions[activeOptionIndex];
  const listboxVisible: boolean = expanded && filteredOptions.length > 0;
  const activeDescendant = (() => {
    if (!listboxVisible || activeOption === undefined) {
      return undefined;
    }

    return `${optionIdPrefix}-${activeOptionIndex}`;
  })();
  const interactive: boolean = !disabled && !readOnly;

  const closeListBox = useCallback((): void => {
    setExpanded(false);
    setActiveOptionIndex(-1);
  }, []);

  const commitValue = (nextValue: string): void => {
    setInputValue(nextValue);
    setFilterValue(nextValue);
    closeListBox();
    onChange(nextValue);
  };

  const focusInput = (): void => {
    inputRef.current?.focus();
  };

  const previewOption = (option: string): void => {
    setInputValue(option);
    selectionRangeRef.current = { end: option.length, start: option.length };
  };

  const revertValue = (): void => {
    setInputValue(value);
    setFilterValue(value);
    closeListBox();
  };

  const setOptionRef = useCallback(
    (index: number, node: HTMLLIElement | null): void => {
      optionRefs.current[index] = node;
    },
    [],
  );

  useEffect((): void => {
    setInputValue(value);
    setFilterValue(value);
    setActiveOptionIndex(-1);
  }, [value]);

  useClampedActiveOptionIndex(
    activeOptionIndex,
    expanded,
    filteredOptions.length,
    setActiveOptionIndex,
    setExpanded,
  );

  useEffect((): void => {
    const selectionRange = selectionRangeRef.current;
    const input = inputRef.current;

    if (selectionRange === null || input === null) {
      return;
    }

    input.setSelectionRange(selectionRange.start, selectionRange.end);
    selectionRangeRef.current = null;
  }, [inputValue]);

  useActiveOptionScroll(
    activeOption,
    activeOptionIndex,
    listboxVisible,
    optionRefs,
  );

  useOutsidePointerDown(closeListBox, rootRef);

  const onInputBlur = (_event: FocusEvent<HTMLInputElement>): void => {
    closeListBox();
  };

  const onInputChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const nextFilterValue: string = event.currentTarget.value;
    const nextFilteredOptions: readonly string[] = filterOptions(
      options,
      nextFilterValue,
    );
    const nextActiveOption: string | undefined = nextFilteredOptions[0];

    setFilterValue(nextFilterValue);

    if (nextActiveOption === undefined) {
      setInputValue(nextFilterValue);
      setActiveOptionIndex(-1);
      setExpanded(false);
      selectionRangeRef.current = null;
      return;
    }

    if (nextFilterValue.length === 0) {
      setActiveOptionIndex(-1);
    } else {
      setActiveOptionIndex(0);
    }

    setExpanded(nextFilterValue.length > 0);

    if (nextFilterValue.length === 0 || nextActiveOption === nextFilterValue) {
      setInputValue(nextFilterValue);
      selectionRangeRef.current = null;
      return;
    }

    setInputValue(nextActiveOption);
    selectionRangeRef.current = {
      end: nextActiveOption.length,
      start: nextFilterValue.length,
    };
  };

  const onInputFocus = (): void => {
    setActiveOptionIndex(-1);
  };

  const onInputClick = (): void => {
    if (!interactive || filteredOptions.length === 0) {
      return;
    }

    setExpanded(true);
  };

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (!interactive) {
      return;
    }

    handleComboboxKeyDown(event, {
      activeOption,
      activeOptionIndex,
      commitValue,
      filteredOptions,
      listboxVisible,
      previewOption,
      revertValue,
      setActiveOptionIndex,
      setExpanded,
    });
  };

  const onButtonMouseDown = (event: MouseEvent<HTMLButtonElement>): void => {
    event.preventDefault();
  };

  const onButtonClick = (): void => {
    if (!interactive || filteredOptions.length === 0) {
      return;
    }

    setExpanded((currentExpanded: boolean): boolean => !currentExpanded);
    focusInput();
  };

  const onOptionMouseDown = (event: MouseEvent<HTMLLIElement>): void => {
    event.preventDefault();
  };

  const onOptionClick = (option: string): void => {
    commitValue(option);
    focusInput();
  };

  return (
    <div aria-haspopup="listbox" className={classes['root']} ref={rootRef}>
      <label className={classes['label']} htmlFor={inputId} id={labelId}>
        {label}
      </label>
      <div>
        <input
          aria-activedescendant={activeDescendant}
          aria-autocomplete="both"
          aria-controls={listBoxId}
          aria-expanded={listboxVisible}
          className={classes['combobox']}
          disabled={disabled}
          id={inputId}
          onBlur={onInputBlur}
          onChange={onInputChange}
          onClick={onInputClick}
          onFocus={onInputFocus}
          onKeyDown={onInputKeyDown}
          readOnly={readOnly}
          ref={inputRef}
          role="combobox"
          type="text"
          value={inputValue}
        />
        <button
          aria-controls={listBoxId}
          aria-expanded={listboxVisible}
          aria-label={`Show ${label} options`}
          className={classes['button']}
          disabled={!interactive || filteredOptions.length === 0}
          onClick={onButtonClick}
          onMouseDown={onButtonMouseDown}
          tabIndex={-1}
          type="button"
        >
          <ComboboxToggleIcon />
        </button>
      </div>
      <ul
        aria-disabled={disabled}
        aria-labelledby={labelId}
        aria-readonly={readOnly}
        className={classes['listbox']}
        hidden={!listboxVisible}
        id={listBoxId}
        role="listbox"
      >
        {filteredOptions.map((option: string, index: number): ReactElement => (
          <ComboboxOption
            ariaSelected={index === activeOptionIndex}
            key={option}
            onOptionClick={onOptionClick}
            onOptionMouseDown={onOptionMouseDown}
            onOptionPointerEnter={(): void => {
              setActiveOptionIndex(index);
            }}
            option={option}
            optionId={`${optionIdPrefix}-${index}`}
            optionIndex={index}
            setOptionRef={setOptionRef}
          />
        ))}
      </ul>
    </div>
  );
}
