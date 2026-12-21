import {type BOCustomerGroupsPageInterface} from '@interfaces/BO/shopParameters/customerSettings/groups';
import {type Page} from '@playwright/test';
import {BOGroupsPage as BOGroupsPageVersion} from '@versions/develop/pages/BO/shopParameters/customerSettings/groups';

/**
 * Groups page for PrestaShop < 9.3 (legacy AdminGroupsController), reassigns the legacy selectors and behaviour
 * on top of the Symfony-migrated develop page object
 * @class
 * @extends BOGroupsPageVersion
 */
class BOGroupsPage extends BOGroupsPageVersion implements BOCustomerGroupsPageInterface {
  private readonly gridForm: string;

  private readonly bulkActionMenuButtonLegacy: string;

  private readonly bulkActionDropdownMenuLegacy: string;

  private readonly selectAllLink: string;

  private readonly bulkDeleteLinkLegacy: string;

  private readonly paginationLimitButton: string;

  private readonly paginationListOpen: string;

  private readonly paginationNumber: (number: number) => string;

  private readonly sortColumnLink: (column: string, direction: string) => string;

  /**
   * @constructs
   * Setting up texts and selectors to use on groups page
   */
  constructor() {
    super();

    this.successfulDefaultGroupsUpdateMessage = 'The settings have been successfully updated.';
    this.alertSuccessBlockParagraph = '.alert-success';

    // Header selectors
    this.newGroupLink = 'a[data-role=page-header-desc-group-link]';

    // Grid selectors
    this.gridForm = '#form-group';
    this.gridTableHeaderTitle = `${this.gridForm} .panel-heading span.badge`;
    this.gridTable = '#table-group';

    // Filter selectors
    this.filterRow = `${this.gridTable} tr.filter`;
    this.filterColumn = (filterBy: string) => `${this.filterRow} [name='groupFilter_${filterBy}']`;
    this.filterSearchButton = '#submitFilterButtongroup';
    this.filterResetButton = 'button[name=\'submitResetgroup\']';

    // Table body selectors
    this.tableBody = `${this.gridTable} tbody`;
    this.tableBodyRows = `${this.tableBody} tr`;
    this.tableBodyRow = (row: number) => `${this.tableBodyRows}:nth-child(${row})`;
    this.tableColumn = (row: number, column: string) => `${this.tableBodyRow(row)} td.column-${column}`;

    // Row actions selectors
    this.tableColumnActions = (row: number) => `${this.tableBodyRow(row)} .btn-group-action`;
    this.tableColumnActionsEditLink = (row: number) => `${this.tableColumnActions(row)} a.edit`;
    this.tableColumnActionsToggleButton = (row: number) => `${this.tableColumnActions(row)} button.dropdown-toggle`;
    this.tableColumnActionsDropdownMenu = (row: number) => `${this.tableColumnActions(row)} .dropdown-menu`;
    this.tableColumnActionsDeleteLink = (row: number) => `${this.tableColumnActionsDropdownMenu(row)} a.delete`;
    this.deleteModalButtonYes = '#popup_ok';

    // Bulk actions selectors
    this.bulkActionMenuButtonLegacy = '#bulk_action_menu_group';
    this.bulkActionDropdownMenuLegacy = 'div.bulk-actions ul.dropdown-menu';
    this.selectAllLink = `${this.bulkActionDropdownMenuLegacy} li:nth-child(1)`;
    this.bulkDeleteLinkLegacy = `${this.bulkActionDropdownMenuLegacy} li:nth-child(4)`;

    // Pagination selectors
    this.paginationDiv = `${this.gridForm} .pagination`;
    this.paginationLimitButton = `${this.paginationDiv} button.dropdown-toggle`;
    this.paginationListOpen = `${this.paginationDiv}.open`;
    this.paginationNumber = (number: number) => `${this.gridForm} div.row li a[data-items='${number}']`;
    this.paginationActiveLabel = `${this.paginationDiv}.pull-right li.active a`;
    this.paginationNextLink = `${this.paginationDiv}.pull-right i.icon-angle-right`;
    this.paginationPreviousLink = `${this.paginationDiv}.pull-right i.icon-angle-left`;

    // Sort selectors
    this.tableHead = `${this.gridTable} thead`;
    this.sortColumnLink = (column: string, direction: string) => `${this.tableHead} a.${direction}-sort-column-${column}-link i`;

    // Default groups options selectors
    this.defaultGroupSelect = (group: string) => ({
      visitors: '#PS_UNIDENTIFIED_GROUP',
      guests: '#PS_GUEST_GROUP',
      customers: '#PS_CUSTOMER_GROUP',
    }[group] ?? '');
    this.defaultGroupsSaveButton = '#group_fieldset_general div.panel-footer button[type="submit"]';
  }

  /**
   * Filter groups, the legacy select submits the filter on change
   * @param page {Page} Browser tab
   * @param filterType {string} Type of filter field (input/select)
   * @param filterBy {string} Column to filter with
   * @param value {string|number} Value to filter, '1' or '0' for a select
   * @return {Promise<void>}
   */
  async filterTable(page: Page, filterType: string, filterBy: string, value: string | number): Promise<void> {
    const currentUrl: string = page.url();

    switch (filterType) {
      case 'input':
        await this.setValue(page, this.filterColumn(filterBy), value);
        await this.clickAndWaitForURL(page, this.filterSearchButton);
        break;

      case 'select':
        await Promise.all([
          page.waitForURL((url: URL): boolean => url.toString() !== currentUrl),
          this.selectByVisibleText(page, this.filterColumn(filterBy), value ? 'Yes' : 'No'),
        ]);
        break;

      default:
        throw new Error(`Filter ${filterBy} was not found`);
    }
  }

  /**
   * Get text from column in table, the name column is filtered with 'b!name'
   * @param page {Page} Browser tab
   * @param row {number} Row on table
   * @param columnName {string} Column name of the value to return
   * @return {Promise<string>}
   */
  async getTextColumn(page: Page, row: number, columnName: string): Promise<string> {
    return super.getTextColumn(page, row, columnName === 'b!name' ? 'name' : columnName);
  }

  /**
   * Delete group from row
   * @param page {Page} Browser tab
   * @param row {number} Row on table
   * @return {Promise<string>}
   */
  async deleteGroup(page: Page, row: number): Promise<string> {
    await Promise.all([
      page.locator(this.tableColumnActionsToggleButton(row)).click(),
      this.waitForVisibleSelector(page, this.tableColumnActionsDeleteLink(row)),
    ]);
    await page.locator(this.tableColumnActionsDeleteLink(row)).click();
    await this.clickAndWaitForURL(page, this.deleteModalButtonYes);

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /**
   * Bulk delete groups, confirmed with the browser dialog
   * @param page {Page} Browser tab
   * @return {Promise<string>}
   */
  async bulkDeleteGroups(page: Page): Promise<string> {
    await this.dialogListener(page, true);

    await Promise.all([
      page.locator(this.bulkActionMenuButtonLegacy).click(),
      this.waitForVisibleSelector(page, this.selectAllLink),
    ]);
    await Promise.all([
      page.locator(this.selectAllLink).click(),
      this.waitForHiddenSelector(page, this.selectAllLink),
    ]);
    await Promise.all([
      page.locator(this.bulkActionMenuButtonLegacy).click(),
      this.waitForVisibleSelector(page, this.bulkDeleteLinkLegacy),
    ]);
    await this.clickAndWaitForPageLoad(page, this.bulkDeleteLinkLegacy);

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /**
   * Select pagination limit
   * @param page {Page} Browser tab
   * @param number {number} Value of pagination limit to select
   * @returns {Promise<string>}
   */
  async selectPaginationLimit(page: Page, number: number): Promise<string> {
    await page.locator(this.paginationLimitButton).click();
    await this.waitForVisibleSelector(page, this.paginationListOpen);
    await this.clickAndWaitForURL(page, this.paginationNumber(number));

    return this.getPaginationLabel(page);
  }

  /**
   * Sort table
   * @param page {Page} Browser tab
   * @param sortBy {string} Column to sort with
   * @param sortDirection {string} Sort direction asc or desc
   * @return {Promise<void>}
   */
  async sortTable(page: Page, sortBy: string, sortDirection: string): Promise<void> {
    await this.clickAndWaitForURL(page, this.sortColumnLink(sortBy, sortDirection));
  }
}

const boCustomerGroupsPage = new BOGroupsPage();
export {boCustomerGroupsPage, BOGroupsPage};
