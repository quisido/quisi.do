import type { RefObject } from 'react';
import { useEffect, useState } from 'react';
import type { CellState } from './grid-cell-state.js';
import { focusGridCell, getNextCell } from './grid-cell-state.js';

interface GridFocusResult {
  readonly activeCell: CellState;
  readonly moveCell: (rowOffset: number, cellOffset: number) => void;
  readonly moveCellTo: (rowIndex: number, cellIndex: number) => void;
}

export const useActiveGridCell = (
  gridRef: RefObject<HTMLTableElement | null>,
): GridFocusResult => {
  const [activeCell, setActiveCell] = useState<CellState>(undefined);

  const moveCell = (rowOffset: number, cellOffset: number): void => {
    setActiveCell((current: CellState): CellState =>
      getNextCell(current, cellOffset, rowOffset),
    );
  };

  const moveCellTo = (rowIndex: number, cellIndex: number): void => {
    setActiveCell({ cellIndex, rowIndex });
  };

  useEffect((): void => {
    if (activeCell === undefined || gridRef.current === null) {
      return;
    }

    focusGridCell(gridRef.current, activeCell);
  }, [activeCell, gridRef]);

  return { activeCell, moveCell, moveCellTo };
};
