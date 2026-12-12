interface CellCoordinate {
  readonly cellIndex: number;
  readonly rowIndex: number;
}

type CellState = CellCoordinate | undefined;

interface CellCounts {
  readonly cellCount: number;
  readonly rowCount: number;
}

const getNextCell = (
  current: CellState,
  cellOffset: number,
  rowOffset: number,
): CellState => {
  if (current === undefined) {
    return { cellIndex: cellOffset, rowIndex: rowOffset };
  }

  return {
    cellIndex: current.cellIndex + cellOffset,
    rowIndex: current.rowIndex + rowOffset,
  };
};

const focusGridCell = (
  grid: HTMLTableElement,
  activeCell: CellCoordinate,
): void => {
  const selector: string = `[data-row-index="${String(activeCell.rowIndex)}"][data-cell-index="${String(
    activeCell.cellIndex,
  )}"]`;
  grid.querySelector<HTMLElement>(selector)?.focus();
};

interface GridCellTabIndexContext extends CellCoordinate {
  readonly activeCell: CellState;
}

const getGridCellTabIndex = (context: GridCellTabIndexContext): number => {
  if (context.activeCell === undefined) {
    if (context.rowIndex === 0 && context.cellIndex === 0) {
      return 0;
    }

    return -1;
  }

  if (
    context.activeCell.cellIndex === context.cellIndex &&
    context.activeCell.rowIndex === context.rowIndex
  ) {
    return 0;
  }

  return -1;
};

export {
  type CellCoordinate,
  type CellCounts,
  type CellState,
  focusGridCell,
  getGridCellTabIndex,
  getNextCell,
};
