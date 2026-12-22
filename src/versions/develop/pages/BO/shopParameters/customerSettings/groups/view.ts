import {type BOCustomerGroupsViewPageInterface} from '@interfaces/BO/shopParameters/customerSettings/groups/view';
import BOBasePage from '@pages/BO/BOBasePage';
import {type Page} from '@playwright/test';

/**
 * View customer group page, contains selectors and functions for the page
 * @class
 * @extends BOBasePage
 */
class BOCustomerGroupsViewPage extends BOBasePage implements BOCustomerGroupsViewPageInterface {
  public readonly pageTitle: (groupName: string) => string;

  public readonly successfulRemoveFromGroupMessage: string;

  public readonly errorRemoveFromDefaultGroupMessage: string;

  public readonly successfulUpdateStatusMessage: string;

  private readonly informationCard: string;

  private readonly informationField: (field: string) => string;

  private readonly categoryDiscountsRows: string;

  private readonly categoryDiscountsRow: (row: number) => string;

  private readonly categoryDiscountsRowCategory: (row: number) => string;

  private readonly categoryDiscountsRowReduction: (row: number) => string;

  private readonly gridPanel: string;

  private readonly gridTableHeaderTitle: string;

  private readonly gridTable: string;

  private readonly gridActionButton: string;

  private readonly gridActionDropDownMenu: string;

  private readonly gridActionShowQueryButton: string;

  private readonly gridActionExportSqlManagerButton: string;

  private readonly showQueryModal: string;

  private readonly showQueryModalTextarea: string;

  private readonly showQueryModalCloseButton: string;

  private readonly tableHead: string;

  private readonly sortColumnDiv: (column: string) => string;

  private readonly sortColumnDirectionDiv: (column: string, direction: string) => string;

  private readonly filterRow: string;

  private readonly filterColumn: (filterBy: string) => string;

  private readonly filterSearchButton: string;

  private readonly filterResetButton: string;

  private readonly tableBodyRows: string;

  private readonly tableColumn: (row: number, column: string) => string;

  private readonly bulkActionBlock: string;

  private readonly bulkActionMenuButton: string;

  private readonly bulkActionMenuButtonEnabled: string;

  private readonly bulkActionDropdownMenu: string;

  private readonly selectAllCheckbox: string;

  private readonly bulkEnableLink: string;

  private readonly bulkDisableLink: string;

  private readonly bulkRemoveFromGroupLink: string;

  private readonly bulkRemoveFromGroupResultAlert: string;

  private readonly paginationDiv: string;

  private readonly paginationActiveLabel: string;

  private readonly paginationLimitSelect: string;

  private readonly paginationPreviousLink: string;

  private readonly paginationNextLink: string;

  /**
   * @constructs
   * Setting up texts and selectors to use on view customer group page
   */
  constructor() {
    super();

    this.pageTitle = (groupName: string) => `Group ${groupName} •`;
    this.successfulUpdateStatusMessage = 'The status has been successfully updated.';
    this.successfulRemoveFromGroupMessage = 'The selection has been successfully removed from the group.';
    this.errorRemoveFromDefaultGroupMessage = 'A customer cannot be removed from their default group.';

    // Group information card
    this.informationCard = '#customer-group-information';
    this.informationField = (field: string) => `${this.informationCard} .customer-group-${field}`;

    // Category discounts card
    this.categoryDiscountsRows = '#customer-group-category-reductions tbody tr';
    this.categoryDiscountsRow = (row: number) => `${this.categoryDiscountsRows}:nth-child(${row})`;
    this.categoryDiscountsRowCategory = (row: number) => `${this.categoryDiscountsRow(row)} .category-reduction-breadcrumb`;
    this.categoryDiscountsRowReduction = (row: number) => `${this.categoryDiscountsRow(row)} .category-reduction-percent`;

    // Members grid selectors
    this.gridPanel = '#customer_group_members_grid_panel';
    this.gridTableHeaderTitle = `${this.gridPanel} .card-header .card-header-title`;
    this.gridTable = '#customer_group_members_grid_table';

    // Grid actions selectors
    this.gridActionButton = '#customer_group_members-grid-actions-button';
    this.gridActionDropDownMenu = '#customer_group_members-grid-actions-dropdown-menu';
    this.gridActionShowQueryButton = '#customer_group_members_grid_action_common_show_query';
    this.gridActionExportSqlManagerButton = '#customer_group_members_grid_action_common_export_sql_manager';
    this.showQueryModal = '#customer_group_members_grid_common_show_query_modal';
    this.showQueryModalTextarea = `${this.showQueryModal} textarea[name="sql"]`;
    this.showQueryModalCloseButton = `${this.showQueryModal} button.close`;

    // Sort selectors
    this.tableHead = `${this.gridTable} thead`;
    this.sortColumnDiv = (column: string) => `${this.tableHead} div.ps-sortable-column[data-sort-col-name="${column}"]`;
    this.sortColumnDirectionDiv = (column: string, direction: string) => `${this.sortColumnDiv(column)}`
      + `[data-sort-direction="${direction}"]`;

    // Filter selectors
    this.filterRow = `${this.gridTable} tr.column-filters`;
    this.filterColumn = (filterBy: string) => `${this.filterRow} [name="customer_group_members[${filterBy}]"]`;
    this.filterSearchButton = `${this.filterRow} button.grid-search-button`;
    this.filterResetButton = `${this.filterRow} button.grid-reset-button`;

    // Table body selectors
    this.tableBodyRows = `${this.gridTable} tbody tr`;
    this.tableColumn = (row: number, column: string) => `${this.tableBodyRows}:nth-child(${row}) td.column-${column}`;

    // Bulk actions selectors
    this.bulkActionBlock = '#customer_group_members_grid .btn-group';
    this.bulkActionMenuButton = `${this.bulkActionBlock} button.js-bulk-actions-btn`;
    this.bulkActionMenuButtonEnabled = `${this.bulkActionMenuButton}:not([disabled])`;
    this.bulkActionDropdownMenu = `${this.bulkActionBlock} div.dropdown-menu.show`;
    this.selectAllCheckbox = `${this.filterRow} #customer_group_members_grid_bulk_action_select_all`;
    this.bulkEnableLink = `${this.bulkActionDropdownMenu} #customer_group_members_grid_bulk_action_enable_selection`;
    this.bulkDisableLink = `${this.bulkActionDropdownMenu} #customer_group_members_grid_bulk_action_disable_selection`;
    this.bulkRemoveFromGroupLink = `${this.bulkActionDropdownMenu} #customer_group_members_grid_bulk_action_remove_from_group`;
    // Removing a member from their default group is refused with an error instead of the success message
    this.bulkRemoveFromGroupResultAlert = `${this.alertSuccessBlockParagraph}, ${this.alertDangerBlockParagraph}`;

    // Pagination selectors
    this.paginationDiv = `${this.gridPanel} .pagination-block`;
    this.paginationActiveLabel = `${this.paginationDiv} ul.pagination + div .col-form-label`;
    this.paginationLimitSelect = `${this.paginationDiv} #paginator_select_page_limit`;
    this.paginationPreviousLink = `${this.gridPanel} a[data-role="previous-page-link"]`;
    this.paginationNextLink = `${this.gridPanel} a[data-role="next-page-link"]`;
  }

  /* Summary methods */
  /**
   * Get a value of the group information card
   * @param page {Page} Browser tab
   * @param field {string} 'name', 'reduction', 'price-display-method' or 'show-prices'
   * @return {Promise<string>}
   */
  async getGroupInformation(page: Page, field: string): Promise<string> {
    return this.getTextContent(page, this.informationField(field));
  }

  /**
   * Get the category discounts of the group, empty when there is none
   * @param page {Page} Browser tab
   * @return {Promise<{category: string, reduction: string}[]>}
   */
  async getCategoryDiscounts(page: Page): Promise<{category: string, reduction: string}[]> {
    const rowsNumber = await page.locator(this.categoryDiscountsRows).count();
    const categoryDiscounts: {category: string, reduction: string}[] = [];

    for (let row = 1; row <= rowsNumber; row++) {
      categoryDiscounts.push({
        category: (await this.getTextContent(page, this.categoryDiscountsRowCategory(row))).replace(/\s+/g, ' '),
        reduction: await this.getTextContent(page, this.categoryDiscountsRowReduction(row)),
      });
    }

    return categoryDiscounts;
  }

  /* Filter methods */
  /**
   * Get number of members
   * @param page {Page} Browser tab
   * @return {Promise<number>}
   */
  async getNumberOfElementInGrid(page: Page): Promise<number> {
    return this.getNumberFromText(page, this.gridTableHeaderTitle);
  }

  /**
   * Reset all filters
   * @param page {Page} Browser tab
   * @return {Promise<void>}
   */
  async resetFilter(page: Page): Promise<void> {
    if (!(await this.elementNotVisible(page, this.filterResetButton, 2000))) {
      await this.clickAndWaitForURL(page, this.filterResetButton);
    }
    await this.waitForVisibleSelector(page, this.filterSearchButton, 2000);
  }

  /**
   * Reset and get number of members
   * @param page {Page} Browser tab
   * @return {Promise<number>}
   */
  async resetAndGetNumberOfLines(page: Page): Promise<number> {
    await this.resetFilter(page);
    return this.getNumberOfElementInGrid(page);
  }

  /**
   * Filter members
   * @param page {Page} Browser tab
   * @param filterType {string} Type of filter field (input/select)
   * @param filterBy {string} Column to filter with
   * @param value {string} Value to filter, '1' or '0' for a select
   * @return {Promise<void>}
   */
  async filterTable(page: Page, filterType: string, filterBy: string, value: string): Promise<void> {
    switch (filterType) {
      case 'input':
        await this.setValue(page, this.filterColumn(filterBy), value);
        break;

      case 'select':
        await this.selectByVisibleText(page, this.filterColumn(filterBy), value === '1' ? 'Yes' : 'No');
        break;

      default:
        throw new Error(`Filter ${filterBy} was not found`);
    }

    await this.clickAndWaitForURL(page, this.filterSearchButton);
  }

  /* Column methods */
  /**
   * Get text from column in table
   * @param page {Page} Browser tab
   * @param row {number} Row on table
   * @param columnName {string} Column id of the value to return
   * @return {Promise<string>}
   */
  async getTextColumn(page: Page, row: number, columnName: string): Promise<string> {
    return this.getTextContent(page, this.tableColumn(row, columnName));
  }

  /**
   * Get column content from all rows
   * @param page {Page} Browser tab
   * @param columnName {string} Column id of the value to return
   * @return {Promise<Array<string>>}
   */
  async getAllRowsColumnContent(page: Page, columnName: string): Promise<string[]> {
    const rowsNumber = await page.locator(this.tableBodyRows).count();
    const allRowsContentTable: string[] = [];

    for (let i = 1; i <= rowsNumber; i++) {
      allRowsContentTable.push(await this.getTextColumn(page, i, columnName));
    }

    return allRowsContentTable;
  }

  /* Bulk actions methods */
  /**
   * Select all rows and open the bulk actions menu
   * @param page {Page} Browser tab
   * @return {Promise<void>}
   */
  private async openBulkActionsMenu(page: Page): Promise<void> {
    await page.locator(this.selectAllCheckbox).click();
    await page.locator(this.bulkActionMenuButtonEnabled).waitFor({state: 'visible'});
    await page.locator(this.bulkActionMenuButton).click();
    await this.waitForVisibleSelector(page, this.bulkActionDropdownMenu);
  }

  /**
   * Enable / disable all the listed members
   * @param page {Page} Browser tab
   * @param status {boolean} True to enable the members
   * @return {Promise<string>}
   */
  async bulkSetStatus(page: Page, status: boolean): Promise<string> {
    await this.openBulkActionsMenu(page);
    await this.clickAndWaitForURL(page, status ? this.bulkEnableLink : this.bulkDisableLink);

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /**
   * Remove all the listed members from the group
   * @param page {Page} Browser tab
   * @return {Promise<string>} The successful message, or the error when a member cannot be removed
   */
  async bulkRemoveFromGroup(page: Page): Promise<string> {
    // The action is confirmed with the browser dialog
    await this.dialogListener(page, true);
    await this.openBulkActionsMenu(page);
    await this.clickAndWaitForURL(page, this.bulkRemoveFromGroupLink);

    return this.getTextContent(page, this.bulkRemoveFromGroupResultAlert);
  }

  /* Grid actions methods */
  /**
   * Open the grid actions dropdown and click on an action
   * @param page {Page} Browser tab
   * @param action {string} Selector of the action
   * @return {Promise<void>}
   */
  private async openGridAction(page: Page, action: string): Promise<void> {
    await page.locator(this.gridActionButton).click();
    await this.waitForVisibleSelector(page, `${this.gridActionDropDownMenu}.show`);
    await page.locator(action).click();
  }

  /**
   * Get the SQL query of the members grid from the "Show SQL query" modal
   * @param page {Page} Browser tab
   * @return {Promise<string>}
   */
  async getSqlQuery(page: Page): Promise<string> {
    await this.openGridAction(page, this.gridActionShowQueryButton);
    await this.waitForVisibleSelector(page, this.showQueryModal);
    const query = await page.locator(this.showQueryModalTextarea).inputValue();

    await page.locator(this.showQueryModalCloseButton).click();
    await this.waitForHiddenSelector(page, this.showQueryModal);

    return query;
  }

  /**
   * Export the members grid query to the SQL Manager (opens its "New SQL query" page)
   * @param page {Page} Browser tab
   * @return {Promise<void>}
   */
  async exportToSqlManager(page: Page): Promise<void> {
    const currentUrl: string = page.url();

    await Promise.all([
      page.waitForURL((url: URL): boolean => url.toString() !== currentUrl),
      this.openGridAction(page, this.gridActionExportSqlManagerButton),
    ]);
  }

  /* Pagination methods */
  /**
   * Get pagination label
   * @param page {Page} Browser tab
   * @return {Promise<string>}
   */
  async getPaginationLabel(page: Page): Promise<string> {
    return this.getTextContent(page, this.paginationActiveLabel);
  }

  /**
   * Select pagination limit
   * @param page {Page} Browser tab
   * @param number {number} Pagination limit number to select
   * @returns {Promise<string>}
   */
  async selectPaginationLimit(page: Page, number: number): Promise<string> {
    const currentUrl: string = page.url();

    await Promise.all([
      page.waitForURL((url: URL): boolean => url.toString() !== currentUrl),
      page.locator(this.paginationLimitSelect).selectOption({label: number.toString()}),
    ]);

    return this.getPaginationLabel(page);
  }

  /**
   * Click on next
   * @param page {Page} Browser tab
   * @returns {Promise<string>}
   */
  async paginationNext(page: Page): Promise<string> {
    await this.clickAndWaitForURL(page, this.paginationNextLink);

    return this.getPaginationLabel(page);
  }

  /**
   * Click on previous
   * @param page {Page} Browser tab
   * @returns {Promise<string>}
   */
  async paginationPrevious(page: Page): Promise<string> {
    await this.clickAndWaitForURL(page, this.paginationPreviousLink);

    return this.getPaginationLabel(page);
  }

  /* Sort methods */
  /**
   * Sort table by clicking on column name
   * @param page {Page} Browser tab
   * @param sortBy {string} Column id to sort with
   * @param sortDirection {string} Sort direction asc or desc
   * @return {Promise<void>}
   */
  async sortTable(page: Page, sortBy: string, sortDirection: string): Promise<void> {
    const sortColumnDiv = this.sortColumnDirectionDiv(sortBy, sortDirection);

    let i: number = 0;
    while (await this.elementNotVisible(page, sortColumnDiv, 2000) && i < 2) {
      await this.clickAndWaitForURL(page, this.sortColumnDiv(sortBy));
      i += 1;
    }

    await this.waitForVisibleSelector(page, sortColumnDiv, 20000);
  }
}

module.exports = new BOCustomerGroupsViewPage();
