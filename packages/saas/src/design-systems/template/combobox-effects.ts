import type { RefObject } from 'react';
import { useEffect } from 'react';

export const useActiveOptionScroll = (
  activeOption: string | undefined,
  activeOptionIndex: number,
  listboxVisible: boolean,
  optionRefs: RefObject<Array<HTMLLIElement | null>>,
): void => {
  useEffect((): void => {
    if (!listboxVisible || activeOption === undefined) {
      return;
    }

    const option: HTMLLIElement | null | undefined =
      optionRefs.current[activeOptionIndex];

    if (typeof option?.scrollIntoView !== 'function') {
      return;
    }

    option.scrollIntoView({ block: 'nearest' });
  }, [activeOption, activeOptionIndex, listboxVisible, optionRefs]);
};

export const useClampedActiveOptionIndex = (
  activeOptionIndex: number,
  expanded: boolean,
  optionCount: number,
  setActiveOptionIndex: (activeOptionIndex: number) => void,
  setExpanded: (expanded: boolean) => void,
): void => {
  useEffect((): void => {
    if (optionCount === 0) {
      if (expanded) {
        setExpanded(false);
      }

      if (activeOptionIndex !== -1) {
        setActiveOptionIndex(-1);
      }

      return;
    }

    if (activeOptionIndex >= optionCount) {
      setActiveOptionIndex(optionCount - 1);
    }
  }, [
    activeOptionIndex,
    expanded,
    optionCount,
    setActiveOptionIndex,
    setExpanded,
  ]);
};

export const useOutsidePointerDown = (
  closeListBox: VoidFunction,
  rootRef: RefObject<HTMLDivElement | null>,
): void => {
  useEffect((): VoidFunction => {
    const onDocumentPointerDown = (event: PointerEvent): void => {
      const { target } = event;

      if (!(target instanceof Node)) {
        return;
      }

      if (rootRef.current?.contains(target)) {
        return;
      }

      closeListBox();
    };

    document.addEventListener('pointerdown', onDocumentPointerDown);

    return (): void => {
      document.removeEventListener('pointerdown', onDocumentPointerDown);
    };
  }, [closeListBox, rootRef]);
};
