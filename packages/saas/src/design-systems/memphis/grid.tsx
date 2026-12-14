import { useRef } from 'react';
import type { Key, ReactElement } from 'react';
import useElementId from '../../hooks/use-element-id.js';
import type { GridProps, GridRow } from '../core/grid-props.js';
import classes from './grid.module.scss';
import { GridRowComponent } from './grid-cell.js';
import { useActiveGridCell } from './use-active-grid-cell.js';

const EMPTY_SET: ReadonlySet<Key> = new Set<Key>();

type SelectedMap = ReadonlyMap<Key, ReadonlySet<Key>>;

const getSelectedMap = (selected: GridProps['selected']): SelectedMap => {
  if (selected instanceof Array) {
    const [rowKey, cellKey] = selected;
    return new Map([[rowKey, new Set([cellKey])]]);
  }

  if (selected instanceof Map) {
    return selected;
  }

  return new Map<Key, ReadonlySet<Key>>();
};

const getAriaMultiSelectable = (
  selected: GridProps['selected'],
): boolean | undefined => {
  if (selected instanceof Map) {
    return true;
  }

  return undefined;
};

export default function Grid({
  caption,
  readOnly,
  rows,
  selected,
}: GridProps): ReactElement {
  const captionId: string = useElementId();
  const gridRef = useRef<HTMLTableElement>(null);
  const { activeCell, moveCell } = useActiveGridCell(gridRef);
  const selectedMap: SelectedMap = getSelectedMap(selected);

  return (
    <table
      aria-readonly={readOnly}
      aria-labelledby={captionId}
      aria-multiselectable={getAriaMultiSelectable(selected)}
      className={classes['grid']}
      ref={gridRef}
      role="grid"
    >
      <caption id={captionId}>{caption}</caption>
      <tbody role="rowgroup">
        {rows.map((row: GridRow, rowIndex): ReactElement => (
          <GridRowComponent
            activeCell={activeCell}
            cellCount={row.cells.length}
            key={row.key}
            onMove={moveCell}
            readOnly={readOnly}
            row={row}
            rowIndex={rowIndex}
            rowCount={rows.length}
            selectionEnabled={selected !== undefined}
            selectedCells={selectedMap.get(row.key) ?? EMPTY_SET}
          />
        ))}
      </tbody>
    </table>
  );
}
