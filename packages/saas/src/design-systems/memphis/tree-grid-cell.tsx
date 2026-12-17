import type { KeyboardEvent, ReactElement } from 'react';
import type { TreeGridCell, TreeGridRow } from '../core/tree-grid-props.js';
import type { CellCoordinate, CellState } from './grid-cell-state.js';
import { getGridCellTabIndex } from './grid-cell-state.js';
import classes from './tree-grid.module.scss';

type ArrowOffset = readonly number[];

const ARROW_OFFSETS: ReadonlyMap<string, ArrowOffset> = new Map([
  ['ArrowDown', [1, 0]],
  ['ArrowLeft', [0, -1]],
  ['ArrowRight', [0, 1]],
  ['ArrowUp', [-1, 0]],
]);

interface TreeGridBounds {
  readonly lastColumns: readonly number[];
  readonly rowCount: number;
}

interface TreeGridTarget {
  readonly cellIndex: number;
  readonly rowIndex: number;
}

const getTreeGridLastColumn = (
  bounds: TreeGridBounds,
  rowIndex: number,
): number | undefined => bounds.lastColumns.at(rowIndex);

const isInsideBounds = (
  bounds: TreeGridBounds,
  target: TreeGridTarget,
): boolean => {
  if (target.rowIndex < 0 || target.rowIndex >= bounds.rowCount) {
    return false;
  }

  const lastColumn: number | undefined = getTreeGridLastColumn(
    bounds,
    target.rowIndex,
  );

  return target.cellIndex >= 0 && target.cellIndex <= (lastColumn ?? -1);
};

const getMoveTarget = (
  bounds: TreeGridBounds,
  coordinate: CellCoordinate,
  arrow: ArrowOffset,
): TreeGridTarget | undefined => {
  const target: TreeGridTarget = {
    cellIndex: coordinate.cellIndex + (arrow[1] ?? 0),
    rowIndex: coordinate.rowIndex + (arrow[0] ?? 0),
  };

  if (!isInsideBounds(bounds, target)) {
    return undefined;
  }

  return target;
};

interface TreeGridEdgeContext extends TreeGridBounds, CellCoordinate {
  readonly ctrlKey: boolean;
  readonly end: boolean;
}

const getRowEdgeTarget = (
  context: TreeGridEdgeContext,
): TreeGridTarget | undefined => {
  const lastColumn: number | undefined = getTreeGridLastColumn(
    context,
    context.rowIndex,
  );
  if (lastColumn === undefined) {
    return undefined;
  }

  if (!context.end) {
    return { cellIndex: 0, rowIndex: context.rowIndex };
  }

  return { cellIndex: lastColumn, rowIndex: context.rowIndex };
};

const getEdgeTarget = (
  context: TreeGridEdgeContext,
): TreeGridTarget | undefined => {
  if (!context.ctrlKey) {
    return getRowEdgeTarget(context);
  }

  if (!context.end) {
    return { cellIndex: 0, rowIndex: 0 };
  }

  const lastRow: number = context.rowCount - 1;
  return {
    cellIndex: getTreeGridLastColumn(context, lastRow) ?? 0,
    rowIndex: lastRow,
  };
};

interface TreeGridKeyHandlerContext extends TreeGridBounds, CellCoordinate {
  readonly onMove: (rowIndex: number, cellIndex: number) => void;
}

const handleArrowKey = (
  event: KeyboardEvent<HTMLTableCellElement>,
  context: TreeGridKeyHandlerContext,
): void => {
  const arrow: ArrowOffset | undefined = ARROW_OFFSETS.get(event.key);
  if (arrow === undefined) {
    return;
  }

  const target: TreeGridTarget | undefined = getMoveTarget(
    context,
    context,
    arrow,
  );
  if (target === undefined) {
    return;
  }

  event.preventDefault();
  context.onMove(target.rowIndex, target.cellIndex);
};

const handleEdgeKey = (
  event: KeyboardEvent<HTMLTableCellElement>,
  context: TreeGridKeyHandlerContext,
): void => {
  if (event.key !== 'End' && event.key !== 'Home') {
    return;
  }

  const target: TreeGridTarget | undefined = getEdgeTarget({
    ...context,
    ctrlKey: event.ctrlKey,
    end: event.key === 'End',
  });
  if (target === undefined) {
    return;
  }

  event.preventDefault();
  context.onMove(target.rowIndex, target.cellIndex);
};

const handleTreeGridCellKeyDown = (
  event: KeyboardEvent<HTMLTableCellElement>,
  context: TreeGridKeyHandlerContext,
): void => {
  handleArrowKey(event, context);
  handleEdgeKey(event, context);
};

interface TreeGridCellComponentProps extends CellCoordinate, TreeGridBounds {
  readonly activeCell: CellState;
  readonly cell: TreeGridCell;
  readonly gridReadOnly: boolean;
  readonly onMove: (rowIndex: number, cellIndex: number) => void;
  readonly rowExpanded: boolean | undefined;
}

const TreeGridCellComponent = ({
  activeCell,
  cell,
  cellIndex,
  gridReadOnly,
  lastColumns,
  onMove,
  rowCount,
  rowExpanded,
  rowIndex,
}: TreeGridCellComponentProps): ReactElement => {
  const bounds: TreeGridBounds = { lastColumns, rowCount };

  return (
    <td
      aria-expanded={cell.expanded}
      aria-readonly={cell.readOnly ?? gridReadOnly}
      className={classes['cell']}
      data-cell-index={cellIndex}
      data-row-index={rowIndex}
      key={cell.key}
      onKeyDown={(event: KeyboardEvent<HTMLTableCellElement>): void => {
        handleTreeGridCellKeyDown(event, {
          ...bounds,
          cellIndex,
          onMove,
          rowIndex,
        });
      }}
      role="gridcell"
      tabIndex={getGridCellTabIndex({ activeCell, cellIndex, rowIndex })}
    >
      {cellIndex === 0 && (
        <span
          aria-hidden="true"
          className={classes['branch-node']}
          data-expanded={rowExpanded}
        />
      )}
      <span className={classes['cell-content']}>{cell.content}</span>
      <span aria-hidden="true" className={classes['confetti']} />
    </td>
  );
};

interface TreeGridRowComponentProps extends TreeGridBounds {
  readonly activeCell: CellState;
  readonly gridReadOnly: boolean;
  readonly onMove: (rowIndex: number, cellIndex: number) => void;
  readonly row: TreeGridRow;
  readonly rowIndex: number;
}

export const TreeGridRowComponent = ({
  activeCell,
  gridReadOnly,
  lastColumns,
  onMove,
  row,
  rowCount,
  rowIndex,
}: TreeGridRowComponentProps): ReactElement => (
  <tr
    aria-expanded={row.expanded}
    className={classes['row']}
    key={row.key}
    role="row"
  >
    {row.cells.map((cell: TreeGridCell, cellIndex): ReactElement => (
      <TreeGridCellComponent
        activeCell={activeCell}
        cell={cell}
        cellIndex={cellIndex}
        gridReadOnly={gridReadOnly}
        key={cell.key}
        lastColumns={lastColumns}
        onMove={onMove}
        rowIndex={rowIndex}
        rowCount={rowCount}
        rowExpanded={row.expanded}
      />
    ))}
  </tr>
);

export { type TreeGridBounds };
