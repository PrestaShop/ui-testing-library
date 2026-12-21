import {type BOCustomerGroupsPageInterface} from '@interfaces/BO/shopParameters/customerSettings/groups';
import BOBasePage from '@pages/BO/BOBasePage';
import {type Page} from '@playwright/test';

/**
 * Customer groups page, contains selectors and functions for the page
 * @class
 * @extends BOBasePage
 */
class BOGroupsPage extends BOBasePage implements BOCustomerGroupsPageInterface {
  public pageTitle: string;

  public successfulDefaultGroupsUpdateMessage: string;

  protected newGroupLink: string;

  protected gridPanel: string;

  protected gridTableHeaderTitle: string;

  protected gridTable: string;

  protected gridActionButton: string;

  protected gridActionDropDownMenu: string;

  protected gridActionShowQueryButton: string;

  protected gridActionExportSqlManagerButton: string;

  protected showQueryModal: string;

  protected showQueryModalTextarea: string;

  protected showQueryModalCloseButton: string;

  protected tableHead: string;

  protected sortColumnDiv: (column: string) => string;

  protected sortColumnDirectionDiv: (column: string, direction: string) => string;

  protected filterRow: string;

  protected filterColumn: (filterBy: string) => string;

  protected filterSearchButton: string;

  protected filterResetButton: string;

  protected tableBody: string;

  protected tableBodyRows: string;

  protected tableBodyRow: (row: number) => string;

  protected tableColumn: (row: number, column: string) => string;

  protected tableColumnActions: (row: number) => string;

  protected tableColumnActionsEditLink: (row: number) => string;

  protected tableColumnActionsToggleButton: (row: number) => string;

  protected tableColumnActionsDropdownMenu: (row: number) => string;

  protected tableColumnActionsViewLink: (row: number) => string;

  protected tableColumnActionsDeleteLink: (row: number) => string;

  protected deleteModalButtonYes: string;

  protected bulkActionBlock: string;

  protected bulkActionMenuButton: string;

  protected bulkActionMenuButtonEnabled: string;

  protected bulkActionDropdownMenu: string;

  protected selectAllCheckbox: string;

  protected bulkDeleteLink: string;

  protected paginationDiv: string;

  protected paginationActiveLabel: string;

  protected paginationLimitSelect: string;

  protected paginationPreviousLink: string;

  protected paginationNextLink: string;

  protected defaultGroupSelect: (group: string) => string;

  protected defaultGroupsSaveButton: string;

  /**
   * @constructs
   * Setting up texts and selectors to use on customer groups page
   */
  constructor() {
    super();

    this.pageTitle = 'Groups •';
    this.successfulDefaultGroupsUpdateMessage = 'Update successful';

    // Header selectors
    this.newGroupLink = '#page-header-desc-configuration-add';

    // Grid selectors
    this.gridPanel = '#customer_groups_grid_panel';
    this.gridTableHeaderTitle = `${this.gridPanel} .card-header .card-header-title`;
    this.gridTable = '#customer_groups_grid_table';

    // Grid actions selectors
    this.gridActionButton = '#customer_groups-grid-actions-button';
    this.gridActionDropDownMenu = '#customer_groups-grid-actions-dropdown-menu';
    this.gridActionShowQueryButton = '#customer_groups_grid_action_common_show_query';
    this.gridActionExportSqlManagerButton = '#customer_groups_grid_action_common_export_sql_manager';
    this.showQueryModal = '#customer_groups_grid_common_show_query_modal';
    this.showQueryModalTextarea = `${this.showQueryModal} textarea[name="sql"]`;
    this.showQueryModalCloseButton = `${this.showQueryModal} button.close`;

    // Sort selectors
    this.tableHead = `${this.gridTable} thead`;
    this.sortColumnDiv = (column: string) => `${this.tableHead} div.ps-sortable-column[data-sort-col-name="${column}"]`;
    this.sortColumnDirectionDiv = (column: string, direction: string) => `${this.sortColumnDiv(column)}`
      + `[data-sort-direction="${direction}"]`;

    // Filter selectors
    this.filterRow = `${this.gridTable} tr.column-filters`;
    this.filterColumn = (filterBy: string) => `${this.filterRow} [name="customer_groups[${filterBy}]"]`;
    this.filterSearchButton = `${this.filterRow} button.grid-search-button`;
    this.filterResetButton = `${this.filterRow} button.grid-reset-button`;

    // Table body selectors
    this.tableBody = `${this.gridTable} tbody`;
    this.tableBodyRows = `${this.tableBody} tr`;
    this.tableBodyRow = (row: number) => `${this.tableBodyRows}:nth-child(${row})`;
    this.tableColumn = (row: number, column: string) => `${this.tableBodyRow(row)} td.column-${column}`;

    // Row actions selectors
    this.tableColumnActions = (row: number) => this.tableColumn(row, 'actions');
    this.tableColumnActionsEditLink = (row: number) => `${this.tableColumnActions(row)} a.grid-edit-row-link`;
    this.tableColumnActionsToggleButton = (row: number) => `${this.tableColumnActions(row)} a.dropdown-toggle`;
    this.tableColumnActionsDropdownMenu = (row: number) => `${this.tableColumnActions(row)} .dropdown-menu`;
    this.tableColumnActionsViewLink = (row: number) => `${this.tableColumnActionsDropdownMenu(row)} a.grid-view-row-link`;
    this.tableColumnActionsDeleteLink = (row: number) => `${this.tableColumnActionsDropdownMenu(row)} a.grid-delete-row-link`;

    // Confirmation modal
    this.deleteModalButtonYes = '#customer_groups-grid-confirm-modal button.btn-confirm-submit';

    // Bulk actions selectors
    this.bulkActionBlock = '#customer_groups_grid .btn-group';
    this.bulkActionMenuButton = `${this.bulkActionBlock} button.js-bulk-actions-btn`;
    this.bulkActionMenuButtonEnabled = `${this.bulkActionMenuButton}:not([disabled])`;
    this.bulkActionDropdownMenu = `${this.bulkActionBlock} div.dropdown-menu.show`;
    this.selectAllCheckbox = `${this.filterRow} #customer_groups_grid_bulk_action_select_all`;
    this.bulkDeleteLink = `${this.bulkActionDropdownMenu} #customer_groups_grid_bulk_action_delete_selection`;

    // Pagination selectors
    this.paginationDiv = `${this.gridPanel} .pagination-block`;
    this.paginationActiveLabel = `${this.paginationDiv} ul.pagination + div .col-form-label`;
    this.paginationLimitSelect = `${this.paginationDiv} #paginator_select_page_limit`;
    this.paginationPreviousLink = `${this.gridPanel} a[data-role="previous-page-link"]`;
    this.paginationNextLink = `${this.gridPanel} a[data-role="next-page-link"]`;

    // Default groups options selectors
    this.defaultGroupSelect = (group: string) => `#customer-groups-default-groups_${group}_group`;
    this.defaultGroupsSaveButton = '#form-default-groups-options-save-button';
  }

  /* Header methods */
  /**
   * Go to new group page
   * @param page {Page} Browser tab
   * @return {Promise<void>}
   */
  async goToNewGroupPage(page: Page): Promise<void> {
    await this.clickAndWaitForURL(page, this.newGroupLink);
  }

  /* Filter methods */
  /**
   * Get number of groups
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
   * Reset and get number of groups
   * @param page {Page} Browser tab
   * @return {Promise<number>}
   */
  async resetAndGetNumberOfLines(page: Page): Promise<number> {
    await this.resetFilter(page);
    return this.getNumberOfElementInGrid(page);
  }

  /**
   * Filter groups
   * @param page {Page} Browser tab
   * @param filterType {string} Type of filter field (input/select)
   * @param filterBy {string} Column to filter with
   * @param value {string|number} Value to filter, '1' or '0' for a select
   * @return {Promise<void>}
   */
  async filterTable(page: Page, filterType: string, filterBy: string, value: string | number): Promise<void> {
    switch (filterType) {
      case 'input':
        await this.setValue(page, this.filterColumn(filterBy), value.toString());
        break;

      case 'select':
        await this.selectByVisibleText(page, this.filterColumn(filterBy), value.toString() === '1' ? 'Yes' : 'No');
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

  /* Row actions methods */
  /**
   * Go to edit group page
   * @param page {Page} Browser tab
   * @param row {number} Row on table
   * @return {Promise<void>}
   */
  async gotoEditGroupPage(page: Page, row: number): Promise<void> {
    await this.clickAndWaitForURL(page, this.tableColumnActionsEditLink(row));
  }

  /**
   * Open the row actions dropdown
   * @param page {Page} Browser tab
   * @param row {number} Row on table
   * @return {Promise<void>}
   */
  private async openRowActions(page: Page, row: number): Promise<void> {
    await page.locator(this.tableColumnActionsToggleButton(row)).click();
    await this.waitForVisibleSelector(page, `${this.tableColumnActionsDropdownMenu(row)}.show`);
  }

  /**
   * Go to view group page
   * @param page {Page} Browser tab
   * @param row {number} Row on table
   * @return {Promise<void>}
   */
  async gotoViewGroupPage(page: Page, row: number): Promise<void> {
    await this.openRowActions(page, row);
    await this.clickAndWaitForURL(page, this.tableColumnActionsViewLink(row));
  }

  /**
   * Is the delete action available on a row (not on a group used as default group)
   * @param page {Page} Browser tab
   * @param row {number} Row on table
   * @return {Promise<boolean>}
   */
  async isDeleteActionVisible(page: Page, row: number): Promise<boolean> {
    return (await page.locator(this.tableColumnActionsDeleteLink(row)).count()) > 0;
  }

  /**
   * Delete group from row
   * @param page {Page} Browser tab
   * @param row {number} Row on table
   * @return {Promise<string>}
   */
  async deleteGroup(page: Page, row: number): Promise<string> {
    await this.openRowActions(page, row);
    await page.locator(this.tableColumnActionsDeleteLink(row)).click();
    await this.waitForVisibleSelector(page, this.deleteModalButtonYes);
    await this.clickAndWaitForURL(page, this.deleteModalButtonYes);

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /* Bulk actions methods */
  /**
   * Bulk delete groups
   * @param page {Page} Browser tab
   * @return {Promise<string>}
   */
  async bulkDeleteGroups(page: Page): Promise<string> {
    await page.locator(this.selectAllCheckbox).click();
    await page.locator(this.bulkActionMenuButtonEnabled).waitFor({state: 'visible'});
    await page.locator(this.bulkActionMenuButton).click();
    await this.waitForVisibleSelector(page, this.bulkActionDropdownMenu);
    await page.locator(this.bulkDeleteLink).click();
    await this.waitForVisibleSelector(page, this.deleteModalButtonYes);
    await this.clickAndWaitForURL(page, this.deleteModalButtonYes);

    return this.getAlertSuccessBlockParagraphContent(page);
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
   * Get the SQL query of the grid from the "Show SQL query" modal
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
   * Export the grid query to the SQL Manager (opens its "New SQL query" page)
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

  /* Default groups options methods */
  /**
   * Get the selected group of a default group
   * @param page {Page} Browser tab
   * @param group {string} Default group: 'visitors', 'guests' or 'customers'
   * @return {Promise<string>}
   */
  async getGroupSelectedValue(page: Page, group: string): Promise<string> {
    return page.locator(this.getDefaultGroupSelect(group)).evaluate(
      (node: HTMLSelectElement) => node.options[node.selectedIndex].textContent?.trim() ?? '',
    );
  }

  /**
   * Get the options of a default group
   * @param page {Page} Browser tab
   * @param group {string} Default group: 'visitors', 'guests' or 'customers'
   * @return {Promise<string>}
   */
  async getGroupDropDownList(page: Page, group: string): Promise<string> {
    return page.locator(this.getDefaultGroupSelect(group)).evaluate(
      (node: HTMLSelectElement) => Array.from(node.options).map((option: HTMLOptionElement) => option.text.trim()).join(' '),
    );
  }

  /**
   * Select a default group and save the default groups options
   * @param page {Page} Browser tab
   * @param group {string} Default group: 'visitors', 'guests' or 'customers'
   * @param groupName {string} Name of the group to select
   * @return {Promise<string>}
   */
  async setDefaultGroup(page: Page, group: string, groupName: string): Promise<string> {
    await this.selectByVisibleText(page, this.getDefaultGroupSelect(group), groupName);
    await this.clickAndWaitForURL(page, this.defaultGroupsSaveButton);

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /**
   * Get the select of a default group
   * @param group {string} Default group: 'visitors', 'guests' or 'customers'
   * @return {string}
   */
  private getDefaultGroupSelect(group: string): string {
    if (!['visitors', 'guests', 'customers'].includes(group)) {
      throw new Error(`Group ${group} was not found`);
    }

    return this.defaultGroupSelect(group);
  }
}

const boCustomerGroupsPage = new BOGroupsPage();
export {boCustomerGroupsPage, BOGroupsPage};
