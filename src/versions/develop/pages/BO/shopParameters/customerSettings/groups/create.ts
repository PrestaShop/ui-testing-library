import dataLanguages from '@data/demo/languages';
import type FakerGroup from '@data/faker/group';
import {type BOCustomerGroupsCreatePageInterface} from '@interfaces/BO/shopParameters/customerSettings/groups/create';
import BOBasePage from '@pages/BO/BOBasePage';
import {type Page} from '@playwright/test';

/**
 * Add / edit customer group page, contains selectors and functions for the page
 * @class
 * @extends BOBasePage
 */
class BOCustomerGroupsCreatePage extends BOBasePage implements BOCustomerGroupsCreatePageInterface {
  public pageTitleCreate: string;

  public pageTitleEdit: string;

  public nameRequiredErrorMessage: string;

  public invalidNameErrorMessage: string;

  public invalidDiscountErrorMessage: string;

  protected groupForm: string;

  protected nameInput: (idLang: number) => string;

  protected nameLanguageButton: string;

  protected nameLanguageItem: (locale: string) => string;

  protected discountInput: string;

  protected priceDisplayMethodSelect: string;

  protected showPricesToggle: (toggle: string) => string;

  protected fieldError: (field: string) => string;

  protected categoryDiscountRows: string;

  protected categoryDiscountRow: (row: number) => string;

  protected categoryDiscountBreadcrumb: (row: number) => string;

  protected categoryDiscountReductionInput: (row: number) => string;

  protected categoryDiscountRemoveButton: (row: number) => string;

  protected addCategoryDiscountButton: string;

  protected categoryDiscountModal: string;

  protected categoryDiscountModalTreeToggle: string;

  protected categoryDiscountModalCollapsedNodes: string;

  protected categoryDiscountModalCategory: (categoryName: string) => string;

  protected categoryDiscountModalReductionInput: string;

  protected categoryDiscountModalConfirmButton: string;

  protected authorizedModuleSwitch: (moduleName: string) => string;

  protected authorizedModuleCheckbox: (moduleName: string) => string;

  protected saveButton: string;

  /**
   * @constructs
   * Setting up titles and selectors to use on add / edit customer group page
   */
  constructor() {
    super();

    this.pageTitleCreate = 'New group •';
    this.pageTitleEdit = 'Editing';
    this.nameRequiredErrorMessage = 'The field name is required at least in your default language.';
    this.invalidNameErrorMessage = 'is invalid';
    this.invalidDiscountErrorMessage = 'The discount value is incorrect (must be a percentage).';

    // Form selectors
    this.groupForm = 'form[name="customer_group"]';
    this.nameInput = (idLang: number) => `#customer_group_name_${idLang}`;
    this.nameLanguageButton = '#customer_group_name_dropdown';
    this.nameLanguageItem = (locale: string) => `${this.groupForm} .js-locale-item[data-locale="${locale}"]`;
    this.discountInput = '#customer_group_reduction';
    this.priceDisplayMethodSelect = '#customer_group_price_display_method';
    this.showPricesToggle = (toggle: string) => `#customer_group_show_prices_${toggle}`;
    this.fieldError = (field: string) => `${this.groupForm} .form-group:has(#customer_group_${field}) [role="alert"]`;

    // Category discounts
    this.categoryDiscountRows = `${this.groupForm} .js-category-reductions-rows tr.js-category-reduction-row`;
    this.categoryDiscountRow = (row: number) => `${this.categoryDiscountRows}:nth-child(${row})`;
    this.categoryDiscountBreadcrumb = (row: number) => `${this.categoryDiscountRow(row)} .js-category-reduction-breadcrumb`;
    this.categoryDiscountReductionInput = (row: number) => `${this.categoryDiscountRow(row)} input[name$="[reduction]"]`;
    this.categoryDiscountRemoveButton = (row: number) => `${this.categoryDiscountRow(row)} .js-remove-category-reduction`;
    this.addCategoryDiscountButton = `${this.groupForm} .js-add-category-reduction`;
    this.categoryDiscountModal = '#category-reduction-modal';
    this.categoryDiscountModalTreeToggle = `${this.categoryDiscountModal} .js-toggle-choice-tree-action`;
    this.categoryDiscountModalCollapsedNodes = `${this.categoryDiscountModal} .choice-tree li.collapsed`;
    this.categoryDiscountModalCategory = (categoryName: string) => `${this.categoryDiscountModal} .choice-tree `
      + `label:text-is("${categoryName}") input[type="radio"]`;
    this.categoryDiscountModalReductionInput = `${this.categoryDiscountModal} `
      + '#customer_group_category_reduction_picker_reduction';
    this.categoryDiscountModalConfirmButton = `${this.categoryDiscountModal} .js-confirm-category-reduction`;

    // Authorized modules
    this.authorizedModuleSwitch = (moduleName: string) => '#customer_group_authorized_modules '
      + `label:text-is("${moduleName}") + .switch-input`;
    this.authorizedModuleCheckbox = (moduleName: string) => `${this.authorizedModuleSwitch(moduleName)} input[type="checkbox"]`;

    this.saveButton = '#save-button';
  }

  /*
  Methods
   */

  /**
   * Show the name input of a language
   * @param page {Page} Browser tab
   * @param locale {string} Locale of the language ('en', 'fr')
   * @return {Promise<void>}
   */
  protected async changeLanguage(page: Page, locale: string): Promise<void> {
    await page.locator(this.nameLanguageButton).click();
    await page.locator(this.nameLanguageItem(locale)).click();
  }

  /**
   * Fill the main fields of the form
   * @param page {Page} Browser tab
   * @param groupData {FakerGroup} Data to set on the form
   * @param discount {string} Discount to set
   * @return {Promise<void>}
   */
  private async fillForm(page: Page, groupData: FakerGroup, discount: string): Promise<void> {
    await this.changeLanguage(page, dataLanguages.english.isoCode);
    await this.setValue(page, this.nameInput(dataLanguages.english.id), groupData.name);

    await this.changeLanguage(page, dataLanguages.french.isoCode);
    await this.setValue(page, this.nameInput(dataLanguages.french.id), groupData.frName);

    await this.setValue(page, this.discountInput, discount);
    await this.selectByVisibleText(page, this.priceDisplayMethodSelect, groupData.priceDisplayMethod);
    await this.setChecked(page, this.showPricesToggle(groupData.shownPrices ? '1' : '0'));
  }

  /**
   * Fill group form, save it and get the successful message
   * @param page {Page} Browser tab
   * @param groupData {FakerGroup} Data to set on create/edit form
   * @return {Promise<string>}
   */
  async createEditGroup(page: Page, groupData: FakerGroup): Promise<string> {
    await this.fillForm(page, groupData, groupData.discount.toString());

    return this.saveForm(page);
  }

  /**
   * Fill the group form with an invalid discount, save it and get the error of the discount field
   * @param page {Page} Browser tab
   * @param groupData {FakerGroup} Data to set on create/edit form (name, price display method...)
   * @param discount {string} Invalid discount value
   * @returns {Promise<string>}
   */
  async setInvalidDiscount(page: Page, groupData: FakerGroup, discount: string): Promise<string> {
    await this.fillForm(page, groupData, discount);
    // A form with errors is displayed again on the same URL
    await this.clickAndWaitForPageLoad(page, this.saveButton);

    return this.getFieldError(page, 'reduction');
  }

  /**
   * Fill the group form with an invalid name in the default language, save it and get the error of the name field
   * @param page {Page} Browser tab
   * @param groupData {FakerGroup} Data to set on the other fields
   * @param name {string} Invalid name, empty or with forbidden characters
   * @returns {Promise<string>}
   */
  async setInvalidName(page: Page, groupData: FakerGroup, name: string): Promise<string> {
    await this.fillForm(page, groupData, groupData.discount.toString());

    await this.changeLanguage(page, dataLanguages.english.isoCode);
    await this.setValue(page, this.nameInput(dataLanguages.english.id), name);

    // A form with errors is displayed again on the same URL
    await this.clickAndWaitForPageLoad(page, this.saveButton);

    return this.getFieldError(page, 'name');
  }

  /**
   * Set discount and save the form
   * @param page {Page} Browser tab
   * @param discount {number}
   * @returns {Promise<string>}
   */
  async setDiscount(page: Page, discount: number): Promise<string> {
    await this.setValue(page, this.discountInput, discount.toString());

    return this.saveForm(page);
  }

  /**
   * Set price display method and save the form
   * @param page {Page} Browser tab
   * @param priceDisplayMethod {string} Value to select on price display method select
   * @returns {Promise<string>}
   */
  async setPriceDisplayMethod(page: Page, priceDisplayMethod: string): Promise<string> {
    await this.selectByVisibleText(page, this.priceDisplayMethodSelect, priceDisplayMethod);

    return this.saveForm(page);
  }

  /**
   * Save the form and get the successful message
   * @param page {Page} Browser tab
   * @returns {Promise<string>}
   */
  async saveForm(page: Page): Promise<string> {
    await this.clickAndWaitForURL(page, this.saveButton);

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /**
   * Get the errors displayed under a field after saving, one per language for a translatable field
   * @param page {Page} Browser tab
   * @param field {string} Field id: 'name', 'reduction'...
   * @returns {Promise<string>}
   */
  async getFieldError(page: Page, field: string): Promise<string> {
    await this.waitForVisibleSelector(page, this.fieldError(field));
    const errors = await page.locator(this.fieldError(field)).allTextContents();

    return errors.map((error: string) => error.trim()).join(' ');
  }

  /* Category discounts */
  /**
   * Add a category discount through the category picker modal (saved with the form)
   * @param page {Page} Browser tab
   * @param categoryName {string} Name of the category, as displayed in the category tree
   * @param reduction {number} Discount of the category
   * @returns {Promise<void>}
   */
  async addCategoryDiscount(page: Page, categoryName: string, reduction: number): Promise<void> {
    await page.locator(this.addCategoryDiscountButton).click();
    await this.waitForVisibleSelector(page, this.categoryDiscountModal);

    // The toggle alternates between expanding and collapsing the whole tree, and keeps its state when the modal is
    // opened again while the tree is collapsed: a second click is then needed
    for (let i = 0; i < 2 && (await page.locator(this.categoryDiscountModalCollapsedNodes).count()) > 0; i++) {
      await page.locator(this.categoryDiscountModalTreeToggle).click();
    }
    // The radio is covered by its styled icon
    await page.locator(this.categoryDiscountModalCategory(categoryName)).check({force: true});
    await this.setValue(page, this.categoryDiscountModalReductionInput, reduction.toString());
    await page.locator(this.categoryDiscountModalConfirmButton).click();
    await this.waitForHiddenSelector(page, this.categoryDiscountModal);
  }

  /**
   * Change the discount of a category discount row (saved with the form)
   * @param page {Page} Browser tab
   * @param row {number} Row of the category discount
   * @param reduction {number} New discount
   * @returns {Promise<void>}
   */
  async setCategoryDiscountReduction(page: Page, row: number, reduction: number): Promise<void> {
    await this.setValue(page, this.categoryDiscountReductionInput(row), reduction.toString());
  }

  /**
   * Remove a category discount row (saved with the form)
   * @param page {Page} Browser tab
   * @param row {number} Row of the category discount
   * @returns {Promise<void>}
   */
  async removeCategoryDiscount(page: Page, row: number): Promise<void> {
    const rowsNumber = await page.locator(this.categoryDiscountRows).count();

    await page.locator(this.categoryDiscountRemoveButton(row)).click();
    await page.waitForFunction(
      ({selector, count}) => document.querySelectorAll(selector).length === count,
      {selector: this.categoryDiscountRows, count: rowsNumber - 1},
    );
  }

  /**
   * Get the category discounts of the form
   * @param page {Page} Browser tab
   * @returns {Promise<{category: string, reduction: string}[]>}
   */
  async getCategoryDiscounts(page: Page): Promise<{category: string, reduction: string}[]> {
    const rowsNumber = await page.locator(this.categoryDiscountRows).count();
    const categoryDiscounts: {category: string, reduction: string}[] = [];

    for (let row = 1; row <= rowsNumber; row++) {
      categoryDiscounts.push({
        category: (await this.getTextContent(page, this.categoryDiscountBreadcrumb(row))).replace(/\s+/g, ' '),
        reduction: await page.locator(this.categoryDiscountReductionInput(row)).inputValue(),
      });
    }

    return categoryDiscounts;
  }

  /* Authorized modules */
  /**
   * Switch a module on or off (saved with the form)
   * @param page {Page} Browser tab
   * @param moduleName {string} Display name of the module
   * @param authorized {boolean} True to authorize the module
   * @returns {Promise<void>}
   */
  async setModuleAuthorized(page: Page, moduleName: string, authorized: boolean): Promise<void> {
    // The checkbox is hidden by the switch widget, which toggles it on click
    if (await this.isModuleAuthorized(page, moduleName) !== authorized) {
      await page.locator(this.authorizedModuleSwitch(moduleName)).click();
    }
  }

  /**
   * Is a module authorized
   * @param page {Page} Browser tab
   * @param moduleName {string} Display name of the module
   * @returns {Promise<boolean>}
   */
  async isModuleAuthorized(page: Page, moduleName: string): Promise<boolean> {
    return this.isChecked(page, this.authorizedModuleCheckbox(moduleName));
  }

  /**
   * Returns the value of a form element
   * @param page {Page}
   * @param inputName {string}
   * @param languageId {number | undefined}
   */
  async getValue(page: Page, inputName: string, languageId?: number): Promise<string> {
    switch (inputName) {
      case 'displayPriceTaxExcluded':
        return page.locator(this.priceDisplayMethodSelect).evaluate(
          (node: HTMLSelectElement) => node.options[node.options.selectedIndex].textContent?.trim() ?? '',
        );
      case 'localizedNames':
        return page.locator(this.nameInput(languageId!)).inputValue();
      case 'reductionPercent':
        return page.locator(this.discountInput).inputValue();
      case 'showPrice':
        return (await this.isChecked(page, this.showPricesToggle('1'))) ? '1' : '0';
      default:
        throw new Error(`Input ${inputName} was not found`);
    }
  }
}

const boCustomerGroupsCreatePage = new BOCustomerGroupsCreatePage();
export {boCustomerGroupsCreatePage, BOCustomerGroupsCreatePage};
