import {BOBasePagePageInterface} from '@interfaces/BO';
import {type Page} from '@playwright/test';

export interface BOCustomerGroupsViewPageInterface extends BOBasePagePageInterface {
  readonly errorRemoveFromDefaultGroupMessage: string;
  readonly pageTitle: (groupName: string) => string;
  readonly successfulRemoveFromGroupMessage: string;
  readonly successfulUpdateStatusMessage: string;

  bulkRemoveFromGroup(page: Page): Promise<string>;
  bulkSetStatus(page: Page, status: boolean): Promise<string>;
  exportToSqlManager(page: Page): Promise<void>;
  filterTable(page: Page, filterType: string, filterBy: string, value: string): Promise<void>;
  getAllRowsColumnContent(page: Page, columnName: string): Promise<string[]>;
  getCategoryDiscounts(page: Page): Promise<{category: string, reduction: string}[]>;
  getGroupInformation(page: Page, field: string): Promise<string>;
  getNumberOfElementInGrid(page: Page): Promise<number>;
  getSqlQuery(page: Page): Promise<string>;
  getTextColumn(page: Page, row: number, columnName: string): Promise<string>;
  paginationNext(page: Page): Promise<string>;
  paginationPrevious(page: Page): Promise<string>;
  resetAndGetNumberOfLines(page: Page): Promise<number>;
  resetFilter(page: Page): Promise<void>;
  selectPaginationLimit(page: Page, number: number): Promise<string>;
  sortTable(page: Page, sortBy: string, sortDirection: string): Promise<void>;
}
