import type SearchWeight from '@data/types/search';
import {BOSearchPageInterface} from '@interfaces/BO/shopParameters/search';
import BOBasePage from '@pages/BO/BOBasePage';
import type {Page} from 'playwright';

/**
 * Search page, contains selectors and functions for the page
 * @class
 * @extends BOBasePage
 */
class BOSearchPage extends BOBasePage implements BOSearchPageInterface {
  public readonly pageTitle: string;

  public readonly successfulUpdateStatusMessage: string;

  public readonly settingsUpdateMessage: string;

  public readonly updateSuccessMessage: string;

  public readonly errorFillFieldMessage: string;

  public readonly errorMaxWordLengthInvalidMessage: string;

  public readonly successfulIndexUpdateMessage: string;

  public readonly successfulIndexRebuildMessage: string;

  private readonly aliasTabLink: string;

  private readonly tagsTabLink: string;

  private readonly indexingForm: string;

  private readonly indexationLabel: (status: number) => string;

  private readonly indexedProducts: string;

  private readonly addMissingProductsLink: string;

  private readonly rebuildEntireIndexLink: string;

  private readonly rebuildEntireIndexCronJobLink: string;

  private readonly indexingSaveFormButton: string;

  private readonly searchForm: string;

  private readonly searchWithinWordInput: (status: number) => string;

  private readonly searchExactEndMatchLabel: (status: number) => string;

  private readonly fuzzySearchLabel: (status: number) => string;

  private readonly maximumApproximateWordsInput: string;

  private readonly maximumWordLengthInput: string;

  private readonly minimumWordLengthInput: string;

  private readonly blacklistedWordsTextarea: (idLang: number) => string;

  private readonly saveFormButton: string;

  private readonly weightForm: string;

  private readonly weightInputValue: (field: string) => string;

  private readonly fieldErrorMessage: (selector: string) => string;

  private readonly weightSaveFormButton: string;

  /**
   * @constructs
   * Setting up titles and selectors to use on search page
   */
  constructor() {
    super();

    this.pageTitle = 'Search •';
    this.successfulCreationMessage = 'Successful creation';
    this.successfulUpdateStatusMessage = 'The status has been successfully updated.';
    this.updateSuccessMessage = 'Update successful';
    this.settingsUpdateMessage = 'Update successful';
    this.errorFillFieldMessage = 'Please fill out this field.';
    this.errorMaxWordLengthInvalidMessage = 'This value should be either positive or zero.';
    this.successfulIndexUpdateMessage = 'The index was successfully updated.';
    this.successfulIndexRebuildMessage = 'The index was successfully rebuilt.';

    // Selectors
    // Tabs
    this.aliasTabLink = '#subtab-AdminAliases';
    this.tagsTabLink = '#subtab-AdminTags';

    // Indexing form
    this.indexingForm = '#configuration_fieldset_indexation';
    this.indexationLabel = (status: number) => `#search-indexation_indexing_${status}`;
    this.indexedProducts = `${this.indexingForm} div.alert p strong`;
    this.addMissingProductsLink = `${this.indexingForm} button[form="search_indexation_add_missing_form"]`;
    this.rebuildEntireIndexLink = `${this.indexingForm} button[form="search_indexation_rebuild_form"]`;
    this.rebuildEntireIndexCronJobLink = `${this.indexingForm} a[href*="/search/indexation/cron"]`;
    this.indexingSaveFormButton = '#form-indexation-save-button';

    // Search form
    this.searchForm = '#configuration_fieldset_search';
    this.searchWithinWordInput = (status: number) => `#search-options_search_within_word_${status}`;
    this.searchExactEndMatchLabel = (status: number) => `#search-options_search_exact_end_match_${status}`;
    this.fuzzySearchLabel = (status: number) => `#search-options_fuzzy_search_${status}`;
    this.maximumApproximateWordsInput = '#search-options_fuzzy_max_words';
    this.maximumWordLengthInput = '#search-options_max_word_length';
    this.minimumWordLengthInput = '#search-options_min_word_length';
    this.blacklistedWordsTextarea = (idLang: number) => `#search-options_blacklisted_words_${idLang}`;
    this.saveFormButton = '#form-search-options-save-button';

    // Weight form
    this.weightForm = '#configuration_fieldset_relevance';
    this.weightInputValue = (field: string) => `#search-weight_${field}`;
    this.weightSaveFormButton = '#form-weight-save-button';

    // Errors displayed under a field
    this.fieldErrorMessage = (selector: string) => `div.form-group:has(${selector}) div.text-danger[role="alert"]`;
  }

  /*
  Methods
   */

  /* Header methods */
  /**
   * Go to aliases page
   * @param page {Page} Browser tab
   * @returns {Promise<void>}
   */
  async goToAliasesPage(page: Page): Promise<void> {
    await this.clickAndWaitForURL(page, this.aliasTabLink);
  }

  /**
   * Go to tags page
   * @param page {Page} Browser tab
   * @returns {Promise<void>}
   */
  async goToTagsPage(page: Page): Promise<void> {
    await this.clickAndWaitForURL(page, this.tagsTabLink);
  }

  // Methods for Indexing form
  /**
   * Returns the number of indexed products
   * @param page {Page} Browser tab
   * @return {Promise<number>}
   */
  async getNumIndexedProducts(page: Page): Promise<number> {
    const text = await this.getTextContent(page, this.indexedProducts);
    const regexIndexedProducts: RegExp = /([0-9]+)\s\/\s/;
    const regexMatch: RegExpMatchArray|null = text.match(regexIndexedProducts);

    if (regexMatch === null) {
      return 0;
    }

    return parseInt(regexMatch[1], 10);
  }

  /**
   * Returns the number of total products
   * @param page {Page} Browser tab
   * @return {Promise<number>}
   */
  async getNumTotalProducts(page: Page): Promise<number> {
    const text = await this.getTextContent(page, this.indexedProducts);
    const regexIndexedProducts: RegExp = /\s\/\s([0-9]+)/;
    const regexMatch: RegExpMatchArray|null = text.match(regexIndexedProducts);

    if (regexMatch === null) {
      return 0;
    }

    return parseInt(regexMatch[1], 10);
  }

  /**
   * Enable/Disable indexing
   * @param page {Page} Browser tab
   * @param toEnable {boolean} True if we need to enable indexing
   * @returns {Promise<string>}
   */
  async setIndexing(page: Page, toEnable: boolean = true): Promise<string> {
    await this.setChecked(page, this.indexationLabel(toEnable ? 1 : 0));
    await this.clickAndWaitForLoadState(page, this.indexingSaveFormButton);
    await this.elementNotVisible(page, this.indexationLabel(!toEnable ? 1 : 0), 2000);

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /**
   * Click "Add missing products to the index"
   * @param page {Page} Browser tab
   * @returns {Promise<string>}
   */
  async clickAddMissingProductsToIndex(page: Page): Promise<string> {
    await this.clickAndWaitForLoadState(page, this.addMissingProductsLink);

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /**
   * Click "Re-build the entire index"
   * @param page {Page} Browser tab
   * @returns {Promise<string>}
   */
  async clickRebuildEntireIndex(page: Page): Promise<string> {
    await this.clickAndWaitForLoadState(page, this.rebuildEntireIndexLink);

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /**
   * Click on the cron jon link for "Re-build the entire index"
   * @param page {Page} Browser tab
   * @returns {Promise<void>}
   */
  async clickRebuildEntireIndexCronJobLink(page: Page): Promise<void> {
    // The cron job URL opens in a new tab: wait for it to finish the indexation before going on
    const [cronPage] = await Promise.all([
      page.context().waitForEvent('page'),
      page.locator(this.rebuildEntireIndexCronJobLink).click({
        button: 'middle',
      }),
    ]);
    await cronPage.waitForLoadState('load');
    await cronPage.close();
  }

  // Methods for search form
  /**
   * Returns if Search exact end match is checked
   * @param page {Page} Browser tab
   * @returns {Promise<boolean>}
   */
  async getSearchExactEndMatchStatus(page: Page): Promise<boolean> {
    return this.isChecked(page, this.searchExactEndMatchLabel(1));
  }

  /**
   * Enable/Disable Search within word
   * @param page {Page} Browser tab
   * @param toEnable {boolean} True if we need to enable Search within word
   * @returns {Promise<string>}
   */
  async setSearchWithinWord(page: Page, toEnable: boolean = true): Promise<string> {
    await this.setChecked(page, this.searchWithinWordInput(toEnable ? 1 : 0));
    await this.clickAndWaitForLoadState(page, this.saveFormButton);

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /**
   * Enable/Disable Search exact end match
   * @param page {Page} Browser tab
   * @param toEnable {boolean} True if we need to enable Search exact end match
   * @returns {Promise<string>}
   */
  async setSearchExactEndMatch(page: Page, toEnable: boolean = true): Promise<string> {
    await this.setChecked(page, this.searchExactEndMatchLabel(toEnable ? 1 : 0));
    await this.clickAndWaitForLoadState(page, this.saveFormButton);
    await this.elementNotVisible(page, this.searchExactEndMatchLabel(!toEnable ? 1 : 0), 2000);

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /**
   * Enable/Disable fuzzy search
   * @param page {Page} Browser tab
   * @param toEnable {boolean} True if we need to enable fuzzy search
   * @returns {Promise<string>}
   */
  async setFuzzySearch(page: Page, toEnable: boolean = true): Promise<string> {
    await this.setChecked(page, this.fuzzySearchLabel(toEnable ? 1 : 0));
    await this.clickAndWaitForLoadState(page, this.saveFormButton);
    await this.elementNotVisible(page, this.fuzzySearchLabel(!toEnable ? 1 : 0), 2000);

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /**
   * Returns the maximum approximate words allowed by fuzzy search
   * @param page {Page} Browser tab
   * @returns {Promise<number>}
   */
  async getMaximumApproximateWords(page: Page): Promise<number> {
    return parseInt(await this.getInputValue(page, this.maximumApproximateWordsInput), 10);
  }

  /**
   * Define the maximum approximate words allowed by fuzzy search
   * @param page {Page} Browser tab
   * @param maxWords {number} Maximum approximate words
   * @returns {Promise<string>}
   */
  async setMaximumApproximateWords(page: Page, maxWords: number): Promise<string> {
    await this.setValue(page, this.maximumApproximateWordsInput, maxWords.toString());
    await this.clickAndWaitForLoadState(page, this.saveFormButton);

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /**
   * Returns the maximum word length (in characters)
   * @param page {Page} Browser tab
   * @returns {Promise<number>}
   */
  async getMaximumWordLength(page: Page): Promise<number> {
    return parseInt(await this.getInputValue(page, this.maximumWordLengthInput), 10);
  }

  /**
   * Define the maximum word length (in characters)
   * @param page {Page} Browser tab
   * @param length {number|string} Length
   * @returns {Promise<string>}
   */
  async setMaximumWordLength(page: Page, length: number|string): Promise<string> {
    await this.setValue(page, this.maximumWordLengthInput, length.toString());
    await this.clickAndWaitForLoadState(page, this.saveFormButton);

    const validationMessage = await page
      .locator(this.maximumWordLengthInput)
      .evaluate((element: HTMLInputElement) => element.validationMessage);

    if (validationMessage.length > 0) {
      return validationMessage;
    }

    if (await this.elementVisible(page, this.fieldErrorMessage(this.maximumWordLengthInput), 1000)) {
      return this.getTextContent(page, this.fieldErrorMessage(this.maximumWordLengthInput));
    }

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /**
   * Returns the minimum word length (in characters)
   * @param page {Page} Browser tab
   * @returns {Promise<number>}
   */
  async getMinimumWordLength(page: Page): Promise<number> {
    return parseInt(await this.getInputValue(page, this.minimumWordLengthInput), 10);
  }

  /**
   * Define the minimum word length (in characters)
   * @param page {Page} Browser tab
   * @param length {number} Length
   * @returns {Promise<string>}
   */
  async setMinimumWordLength(page: Page, length: number): Promise<string> {
    await this.setValue(page, this.minimumWordLengthInput, length.toString());
    await this.clickAndWaitForLoadState(page, this.saveFormButton);

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /**
   * Returns blacklisted words in specific lang
   * @param page {Page} Browser tab
   * @param idLang {number} ID Lang
   * @returns {Promise<string>}
   */
  async getBlacklistedWords(page: Page, idLang: number): Promise<string> {
    return this.getInputValue(page, this.blacklistedWordsTextarea(idLang));
  }

  /**
   * Define the blacklisted words value in specific lang
   * @param page {Page} Browser tab
   * @param idLang {number} ID Lang
   * @param words {string} ID Lang
   * @returns {Promise<string>}
   */
  async setBlacklistedWords(page: Page, idLang: number, words: string): Promise<string> {
    await this.setValue(page, this.blacklistedWordsTextarea(idLang), words);
    await this.clickAndWaitForLoadState(page, this.saveFormButton);

    return this.getAlertSuccessBlockParagraphContent(page);
  }

  /**
   * Returns the field configuration depending the field label
   * @param field {SearchWeight}
   * @returns {string}
   */
  protected getWeightSelector(field: SearchWeight): string {
    let selField: string = '';

    switch (field) {
      case 'Product name weight':
        selField = 'product_name_weight';
        break;
      case 'Reference weight':
        selField = 'reference_weight';
        break;
      case 'Short description weight':
        selField = 'short_description_weight';
        break;
      case 'Description weight':
        selField = 'description_weight';
        break;
      case 'Category weight':
        selField = 'category_weight';
        break;
      case 'Brand weight':
        selField = 'brand_weight';
        break;
      case 'Tags weight':
        selField = 'tags_weight';
        break;
      case 'Attributes weight':
        selField = 'attributes_weight';
        break;
      case 'Features weight':
        selField = 'features_weight';
        break;
      default:
        throw new Error(`The field "${field}" is not managed`);
    }

    return selField;
  }

  /**
   * Get Weight Input Value
   * @param page {Page} Browser tab
   * @param field {SearchWeight} Name of the field
   * @returns {Promise<number>}
   */
  async getWeightInputValue(page: Page, field: SearchWeight): Promise<number> {
    return parseInt(await this.getInputValue(page, this.weightInputValue(this.getWeightSelector(field))), 10);
  }

  /**
   * Set Weight Input Value
   * @param page {Page} Browser tab
   * @param field {SearchWeight} Name of the field
   * @param value {number} Value of the field
   * @returns {Promise<string>}
   */
  async setWeightInputValue(page: Page, field: SearchWeight, value: number): Promise<string> {
    await this.setInputValue(page, this.weightInputValue(this.getWeightSelector(field)), value.toString());
    await this.clickAndWaitForLoadState(page, this.weightSaveFormButton);

    return this.getAlertSuccessBlockParagraphContent(page);
  }
}

const boSearchPage = new BOSearchPage();
export {boSearchPage, BOSearchPage};
