import { Table } from 'console-table-printer';
import type { AuditDetails } from './audit-details.js';
import HeadingsToRowReducer from './audit-details-table-headings-to-row-reducer.js';
import mapHeadingToColumn from './map-audit-details-table-heading-to-column.js';

export default class AuditDetailsTable {
  readonly #headings: AuditDetails.TableColumnHeading[] = [];

  readonly #items: AuditDetails.TableItem[] = [];

  public constructor({ headings, items }: AuditDetails.Table) {
    this.#headings = headings;
    this.#items = items;
  }

  readonly #mapItemToRow = (
    item: AuditDetails.TableItem,
  ): Record<string, string> => {
    const reduceHeadingsToRow = new HeadingsToRowReducer(item).run;
    return this.#headings.reduce(reduceHeadingsToRow, {});
  };

  public toString(): string {
    const table = new Table({
      columns: this.#headings.map(mapHeadingToColumn),
      rows: this.#items.map(this.#mapItemToRow),
    });
    return table.render();
  }
}
