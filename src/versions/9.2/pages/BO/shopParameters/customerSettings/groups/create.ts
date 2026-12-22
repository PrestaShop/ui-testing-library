import dataLanguages from '@data/demo/languages';
import type FakerGroup from '@data/faker/group';
import {type BOCustomerGroupsCreatePageInterface} from '@interfaces/BO/shopParameters/customerSettings/groups/create';
import {type Page} from '@playwright/test';
import {
  BOCustomerGroupsCreatePage as BOCustomerGroupsCreatePageVersion,
} from '@versions/develop/pages/BO/shopParameters/customerSettings/groups/create';

/**
 * Add / edit group page for PrestaShop < 9.3 (legacy AdminGroupsController), reassigns the legacy selectors and
 * behaviour on top of the Symfony-migrated develop page object
 * @class
 * @extends BOCustomerGroupsCreatePageVersion
 */
class BOCustomerGroupsCreatePage extends BOCustomerGroupsCreatePageVersion implements BOCustomerGroupsCreatePageInterface {
  private readonly dropdownButton: string;

  private readonly dropdownMenuItemLink: (idLang: number) => string;

  /**
   * @constructs
   * Setting up texts and selectors to use on add group page
   */
  constructor() {
    super();

    this.pageTitleCreate = 'Groups > Add new •';
    this.pageTitleEdit = 'Groups > Edit:';
    this.nameRequiredErrorMessage = 'The field name is required at least in English (English).';
    this.alertSuccessBlockParagraph = '.alert-success';

    // Form selectors
    this.groupForm = '#group_form';
    this.nameInput = (idLang: number) => `#name_${idLang}`;
    this.discountInput = '#reduction';
    this.priceDisplayMethodSelect = '#price_display_method';
    this.showPricesToggle = (toggle: string) => `${this.groupForm} #show_prices_${toggle === '1' ? 'on' : 'off'}`;
    this.saveButton = '#group_form_submit_btn';

    // Language selectors
    this.dropdownButton = `${this.groupForm} button.dropdown-toggle`;
    this.dropdownMenuItemLink = (idLang: number) => `${this.groupForm} .open ul.dropdown-menu:visible li:nth-child(${idLang}) a`;
  }

  /**
   * Show the name input of a language
   * @param page {Page} Browser tab
   * @param locale {string} Locale of the language ('en', 'fr')
   * @return {Promise<void>}
   */
  protected async changeLanguage(page: Page, locale: string): Promise<void> {
    const idLang: number = locale === dataLanguages.french.isoCode ? dataLanguages.french.id : dataLanguages.english.id;

    await Promise.all([
      page.locator(this.dropdownButton).first().click(),
      this.waitForVisibleSelector(page, this.dropdownMenuItemLink(idLang)),
    ]);
    await Promise.all([
      page.locator(this.dropdownMenuItemLink(idLang)).click(),
      this.waitForHiddenSelector(page, this.dropdownMenuItemLink(idLang)),
    ]);
  }

  /**
   * Fill the group form with an invalid discount and save it, the error is displayed in the alert block
   * @param page {Page} Browser tab
   * @param groupData {FakerGroup} Data to set on create/edit form (name, price display method...)
   * @param discount {string} Invalid discount value
   * @returns {Promise<string>}
   */
  async setInvalidDiscount(page: Page, groupData: FakerGroup, discount: string): Promise<string> {
    await this.changeLanguage(page, dataLanguages.english.isoCode);
    await this.setValue(page, this.nameInput(dataLanguages.english.id), groupData.name);
    await this.changeLanguage(page, dataLanguages.french.isoCode);
    await this.setValue(page, this.nameInput(dataLanguages.french.id), groupData.frName);
    await this.setValue(page, this.discountInput, discount);
    await this.selectByVisibleText(page, this.priceDisplayMethodSelect, groupData.priceDisplayMethod);
    await this.setChecked(page, this.showPricesToggle(groupData.shownPrices ? '1' : '0'));
    await this.clickAndWaitForURL(page, this.saveButton);

    return this.getAlertDangerBlockParagraphContent(page);
  }
}

const boCustomerGroupsCreatePage = new BOCustomerGroupsCreatePage();
export {boCustomerGroupsCreatePage, BOCustomerGroupsCreatePage};
