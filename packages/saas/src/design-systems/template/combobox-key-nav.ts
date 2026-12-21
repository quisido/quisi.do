import type { KeyboardEvent } from 'react';

interface ComboboxKeyNav {
  readonly activeOption: string | undefined;
  readonly activeOptionIndex: number;
  readonly commitValue: (value: string) => void;
  readonly filteredOptions: readonly string[];
  readonly listboxVisible: boolean;
  readonly previewOption: (option: string) => void;
  readonly revertValue: VoidFunction;
  readonly setActiveOptionIndex: (activeOptionIndex: number) => void;
  readonly setExpanded: (expanded: boolean) => void;
}

const handleArrowKey = (
  delta: number,
  event: KeyboardEvent<HTMLInputElement>,
  keyNav: ComboboxKeyNav,
): void => {
  const { activeOptionIndex, filteredOptions } = keyNav;
  const optionCount: number = filteredOptions.length;

  if (optionCount === 0) {
    return;
  }

  event.preventDefault();
  keyNav.setExpanded(true);

  let nextOptionIndex: number = optionCount - 1;

  if (delta > 0) {
    nextOptionIndex =
      activeOptionIndex < 0 ? 0 : (activeOptionIndex + 1) % optionCount;
  } else if (activeOptionIndex >= 0) {
    nextOptionIndex = (activeOptionIndex - 1 + optionCount) % optionCount;
  }

  keyNav.setActiveOptionIndex(nextOptionIndex);
  keyNav.previewOption(filteredOptions[nextOptionIndex] ?? '');
};

export const handleComboboxKeyDown = (
  event: KeyboardEvent<HTMLInputElement>,
  keyNav: ComboboxKeyNav,
): void => {
  const { activeOption, commitValue, listboxVisible } = keyNav;

  switch (event.key) {
    case 'ArrowDown': {
      handleArrowKey(1, event, keyNav);
      break;
    }

    case 'ArrowUp': {
      handleArrowKey(-1, event, keyNav);
      break;
    }

    case 'Enter': {
      if (!listboxVisible || activeOption === undefined) {
        return;
      }

      event.preventDefault();
      commitValue(activeOption);
      break;
    }

    case 'Escape': {
      event.preventDefault();
      keyNav.revertValue();
      break;
    }

    case 'Tab': {
      if (listboxVisible && activeOption !== undefined) {
        commitValue(activeOption);
      }

      break;
    }

    default:
      break;
  }
};
