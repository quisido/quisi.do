import type { Key, KeyboardEvent, ReactElement } from 'react';
import type { GridCell, GridRow } from '../core/grid-props.js';
import { getGridCellTabIndex } from './grid-cell-state.js';
import type {
  CellCoordinate,
  CellCounts,
  CellState,
} from './grid-cell-state.js';

type ArrowOffset = readonly number[];

const ARROW_OFFSETS: ReadonlyMap<string, ArrowOffset> = new Map([
  ['ArrowDown', [1, 0]],
  ['ArrowLeft', [0, -1]],
  ['ArrowRight', [0, 1]],
  ['ArrowUp', [-1, 0]],
]);

const getGridCellSelected = (
  selectionEnabled: boolean,
  isSelected: boolean,
): boolean | undefined => {
  if (!selectionEnabled) {
    return undefined;
  }

  return isSelected;
};

interface GridCellKeyHandlerContext extends CellCounts, CellCoordinate {
  readonly onMove: (rowOffset: number, cellOffset: number) => void;
}

const handleGridCellKeyDown = (
  event: KeyboardEvent<HTMLTableCellElement>,
  context: GridCellKeyHandlerContext,
): void => {
  const offset: ArrowOffset | undefined = ARROW_OFFSETS.get(event.key);
  if (offset === undefined) {
    return;
  }

  const [rowOffset, cellOffset] = offset;
  const nextRowIndex: number = context.rowIndex + (rowOffset ?? 0);
  const nextCellIndex: number = context.cellIndex + (cellOffset ?? 0);
  if (
    nextRowIndex < 0 ||
    nextCellIndex < 0 ||
    nextRowIndex >= context.rowCount ||
    nextCellIndex >= context.cellCount
  ) {
    return;
  }

  event.preventDefault();
  context.onMove(rowOffset ?? 0, cellOffset ?? 0);
};

interface GridCellComponentProps extends CellCounts, CellCoordinate {
  readonly activeCell: CellState;
  readonly cell: GridCell;
  readonly isSelected: boolean;
  readonly onMove: (rowOffset: number, cellOffset: number) => void;
  readonly readOnly: boolean | undefined;
  readonly selectionEnabled: boolean;
}

const GridCellComponent = ({
  activeCell,
  cell,
  cellCount,
  cellIndex,
  isSelected,
  onMove,
  readOnly,
  rowCount,
  rowIndex,
  selectionEnabled,
}: GridCellComponentProps): ReactElement => (
  <td
    aria-readonly={readOnly}
    aria-selected={getGridCellSelected(selectionEnabled, isSelected)}
    data-cell-index={cellIndex}
    data-row-index={rowIndex}
    key={cell.key}
    onKeyDown={(event: KeyboardEvent<HTMLTableCellElement>): void => {
      handleGridCellKeyDown(event, {
        cellCount,
        cellIndex,
        onMove,
        rowCount,
        rowIndex,
      });
    }}
    role="gridcell"
    tabIndex={getGridCellTabIndex({ activeCell, cellIndex, rowIndex })}
  >
    {cell.content}
  </td>
);

interface GridRowComponentProps extends CellCounts {
  readonly activeCell: CellState;
  readonly onMove: (rowOffset: number, cellOffset: number) => void;
  readonly readOnly: boolean | undefined;
  readonly row: GridRow;
  readonly rowIndex: number;
  readonly selectedCells: ReadonlySet<Key>;
  readonly selectionEnabled: boolean;
}

export const GridRowComponent = ({
  activeCell,
  cellCount,
  onMove,
  readOnly,
  row,
  rowCount,
  rowIndex,
  selectedCells,
  selectionEnabled,
}: GridRowComponentProps): ReactElement => (
  <tr key={row.key} role="row">
    {row.cells.map((cell: GridCell, cellIndex): ReactElement => (
      <GridCellComponent
        activeCell={activeCell}
        cell={cell}
        cellCount={cellCount}
        cellIndex={cellIndex}
        isSelected={selectedCells.has(cell.key)}
        key={cell.key}
        onMove={onMove}
        readOnly={readOnly}
        rowCount={rowCount}
        rowIndex={rowIndex}
        selectionEnabled={selectionEnabled}
      />
    ))}
  </tr>
);
