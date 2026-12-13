import { useMemo, useRef } from 'react';
import type { ReactElement } from 'react';
import type { TreeGridProps, TreeGridRow } from '../core/tree-grid-props.js';
import classes from './tree-grid.module.scss';
import { TreeGridRowComponent } from './tree-grid-cell.js';
import type { TreeGridBounds } from './tree-grid-cell.js';
import { useActiveGridCell } from './use-active-grid-cell.js';

export default function TreeGrid({
  caption,
  readOnly: isTreeGridReadOnly = true,
  rows,
}: TreeGridProps): ReactElement {
  const treeGridRef = useRef<HTMLTableElement>(null);
  const { activeCell, moveCellTo } = useActiveGridCell(treeGridRef);

  const bounds: TreeGridBounds = useMemo(
    (): TreeGridBounds => ({
      lastColumns: rows.map(
        ({ cells }: TreeGridRow): number => cells.length - 1,
      ),
      rowCount: rows.length,
    }),
    [rows],
  );

  return (
    <table
      aria-readonly={isTreeGridReadOnly}
      className={classes['tree-grid']}
      ref={treeGridRef}
      role="treegrid"
    >
      <caption className={classes['caption']}>
        <span aria-hidden="true" className={classes['caption-kicker']}>
          ROOT / BRANCH / BLOOM
        </span>
        <span className={classes['caption-text']}>{caption}</span>
        <span aria-hidden="true" className={classes['caption-sun']} />
      </caption>
      <tbody className={classes['body']} role="rowgroup">
        {rows.map((row: TreeGridRow, rowIndex): ReactElement => (
          <TreeGridRowComponent
            activeCell={activeCell}
            gridReadOnly={isTreeGridReadOnly}
            key={row.key}
            lastColumns={bounds.lastColumns}
            onMove={moveCellTo}
            row={row}
            rowIndex={rowIndex}
            rowCount={bounds.rowCount}
          />
        ))}
      </tbody>
    </table>
  );
}
