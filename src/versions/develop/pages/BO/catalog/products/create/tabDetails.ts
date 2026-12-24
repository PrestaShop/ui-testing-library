import BOBasePage from '@pages/BO/BOBasePage';
import boProductsCreatePage from '@pages/BO/catalog/products/create';

// Import data
import type FakerProduct from '@data/faker/product';
import type {ProductCustomization, ProductFeatures} from '@data/types/product';
import type {BOProductsCreateTabDetailsPageInterface} from '@interfaces/BO/catalog/products/create/tabDetails';

import type {Frame, Page} from 'playwright';

/**
 * Details tab on product page, contains functions that can be used on the page
 * @class
 * @extends BOBasePage
 */
class DetailsTab extends BOBasePage implements BOProductsCreateTabDetailsPageInterface {
  public readonly featureCustomValueNotDefaultLanguageMessage: string;

  protected detailsTabLink: string;

  private readonly productEAN13Input: string;

  private readonly productISBNInput: string;

  private readonly referenceFormErrorMessage: (inputNumber:number) => string;

  private readonly productMPNInput: string;

  protected productReferenceInput: string;

  private readonly productUPCInput: string;

  private readonly productConditionSelect: string;

  private readonly confirmDeleteFeatureButton: string;

  private readonly tableFeatures: string;

  private readonly tableFeaturesRow: string;

  private readonly tableFeaturesRowNth: (nthChild: number) => string;

  private readonly tableFeaturesCellAction: (nthChild: number) => string;

  private readonly tableFeaturesBtnDelete: (nthChild: number) => string;

  private readonly tableFeatureValueRowNth: (nth: number) => string;

  private readonly tableFeatureValueBtnEdit: (nth: number) => string;

  private readonly tableFeatureValuePreview: (nth: number) => string;

  private readonly tableFeatureValueCustomInput: (nth: number, langId: number) => string;

  private readonly featureValueEditorOpen: string;

  private readonly featureValueEditorOption: (featureValue: string) => string;

  private readonly featureValueEditorCustomOption: string;

  private readonly manageFeaturesLink: string;

  private readonly manageAllFilesLink: string;

  private readonly searchFileInput: string;

  private readonly searchFileResult: string;

  private readonly addNewFileButton: string;

  private readonly createFileFrame: string;

  private readonly fileNameInput: string;

  private readonly fileDescriptionInput: string;

  private readonly attachFileButton: string;

  private readonly saveFileButton: string;

  private readonly deleteFileConfirmButton: string;

  private readonly noFileAttachedErrorAlert: string;

  private readonly customizationRow: string;

  private readonly addNewCustomizationButton: string;

  private readonly confirmDeleteCustomizationButton: string;

  private readonly deleteCustomizationModal: string;

  private readonly deleteFileModal: string;

  private readonly addFeatureFeatureSelect: string;

  private readonly addFeatureValueSelect: string;

  private readonly addFeatureValueButtonLang: string;

  private readonly addFeatureValueSpanLang: (lang: string) => string;

  private readonly addFeatureValueInputLang: (langId: number) => string;

  private readonly addFeatureButton: string;

  private readonly deleteFeatureModal: string;

  private readonly deleteFileIcon: (row: number) => string;

  private readonly displayCondition: (row: number) => string;

  private readonly customizationIdentifierInput: (row: number) => string;

  private readonly customizationNameInput: (row: number) => string;

  private readonly customizationTypeSelect: (row: number) => string;

  private readonly deleteCustomizationIcon: (row: number) => string;

  private readonly customizationRequiredButton: (row: number) => string;

  private readonly customizationRequiredButtonStatus: (row: number, toEnable: number) => string;

  /**
     * @constructs
     * Setting up texts and selectors to use on details tab
     */
  constructor() {
    super();

    // Messages
    this.featureCustomValueNotDefaultLanguageMessage = 'The field "Custom value" is required at least in your default language.';

    // Selectors in details tab
    // References section
    this.detailsTabLink = '#product_details-tab-nav';
    this.productReferenceInput = '#product_details_references_reference';
    this.productMPNInput = '#product_details_references_mpn';
    this.productUPCInput = '#product_details_references_upc';
    this.productEAN13Input = '#product_details_references_ean_13';
    this.productISBNInput = '#product_details_references_isbn';
    this.referenceFormErrorMessage = (inputNumber:number) => `#product_details_references div:nth-child(${inputNumber})`
    + ' div.alert-text';
    // Features section
    this.addFeatureFeatureSelect = '#product_details_features_feature_id';
    this.addFeatureValueSelect = '#product_details_features_feature_value_id';
    this.addFeatureValueButtonLang = '#product_details_features_custom_value_dropdown';
    this.addFeatureValueSpanLang = (lang: string) => `${this.addFeatureValueButtonLang} + div.dropdown-menu.show`
            + `> span[data-locale='${lang}']`;
    this.addFeatureValueInputLang = (langId: number) => `#product_details_features_custom_value_${langId}`;
    this.addFeatureButton = '#product_details_features_add_feature';
    this.deleteFeatureModal = '#modal-confirm-delete-feature-value';
    this.confirmDeleteFeatureButton = `${this.deleteFeatureModal} div.modal-footer button.btn-confirm-submit`;
    this.tableFeatures = '#product_details_features_feature_collection tbody';
    this.tableFeaturesRow = `${this.tableFeatures} tr`;
    this.tableFeaturesRowNth = (nthChild: number) => `${this.tableFeaturesRow}:nth-child(${nthChild})`;
    this.tableFeaturesCellAction = (nthChild: number) => `${this.tableFeaturesRowNth(nthChild)} td.feature-actions`;
    this.tableFeaturesBtnDelete = (nthChild: number) => `${this.tableFeaturesCellAction(nthChild)} button.delete-feature-value`;
    // Feature value rows only, the hidden rows of the features are skipped
    this.tableFeatureValueRowNth = (nth: number) => `:nth-match(${this.tableFeatures} tr.product-feature-value, ${nth})`;
    this.tableFeatureValueBtnEdit = (nth: number) => `${this.tableFeatureValueRowNth(nth)} button.edit-feature-value`;
    this.tableFeatureValuePreview = (nth: number) => `${this.tableFeatureValueRowNth(nth)} .feature-value-preview `
      + '.text-preview-value';
    this.tableFeatureValueCustomInput = (nth: number, langId: number) => `${this.tableFeatureValueRowNth(nth)} `
      + `.js-locale-input input[name$="[custom_value][${langId}]"]`;
    this.featureValueEditorOpen = '.select2-container--open';
    this.featureValueEditorOption = (featureValue: string) => `${this.featureValueEditorOpen} `
      + `li.select2-results__option:text-is("${featureValue}")`;
    // The custom value option is always the first one of the editor
    this.featureValueEditorCustomOption = `${this.featureValueEditorOpen} li.select2-results__option:first-child`;
    this.manageFeaturesLink = 'div.product-features-controls + div > a';
    // Attached files section
    this.manageAllFilesLink = '#product_details div.small.font-secondary a[href*=\'sell/attachments/\']';
    this.searchFileInput = '#product_details_attachments_attached_files_search_input';
    this.searchFileResult = '#product_details_attachments_attached_files div.search-with-icon span div';
    this.addNewFileButton = '#product_details_attachments_add_attachment_btn';
    this.createFileFrame = '#modal-create-product-attachment';
    this.fileNameInput = '#attachment_name_1';
    this.fileDescriptionInput = '#attachment_file_description_1';
    this.attachFileButton = '#attachment_file';
    this.saveFileButton = '#main-div div.card-footer button';
    this.deleteFileIcon = (row: number) => `#product_details_attachments_attached_files_${row} i.entity-item-delete`;
    this.deleteFileModal = '#modal-confirm-remove-entity';
    this.deleteFileConfirmButton = `${this.deleteFileModal} div.modal-footer button.btn-confirm-submit`;
    this.noFileAttachedErrorAlert = '#product_details_attachments_attached_files div.alert-info p.alert-text';
    // Display condition section
    this.displayCondition = (toEnable: number) => `#product_details_show_condition_${toEnable}`;
    this.productConditionSelect = '#product_details_condition';
    // Customization section
    this.customizationRow = '#product_details_customizations_customization_fields .customization-field-row';
    this.addNewCustomizationButton = '#product_details_customizations_add_customization_field';
    this.customizationIdentifierInput = (row: number) => `${this.customizationRow}:nth-child(${row}) input`
      + '[name^="product[details][customizations][customization_fields]"][name$="[id]"]';
    this.customizationNameInput = (row: number) => `${this.customizationRow}:nth-child(${row}) input`
      + '[name^="product[details][customizations][customization_fields]"][name$="[name][1]"]';
    this.customizationTypeSelect = (row: number) => `${this.customizationRow}:nth-child(${row}) select`
      + '[name^="product[details][customizations][customization_fields]"][name$="[type]"]';
    this.customizationRequiredButton = (row: number) => `${this.customizationRow}:nth-child(${row}) input`
      + '[name^="product[details][customizations][customization_fields]"][name$="[required]"]';
    this.customizationRequiredButtonStatus = (row: number, toEnable: number) => `${this.customizationRequiredButton(row)}`
      + `[value="${toEnable}"]`;
    this.deleteCustomizationIcon = (row: number) => `${this.customizationRow}:nth-child(${row}) button`
      + '[name^="product[details][customizations][customization_fields]"][name$="[remove]"]';
    this.deleteCustomizationModal = '#modal-confirm-delete-customization';
    this.confirmDeleteCustomizationButton = `${this.deleteCustomizationModal} div.modal-footer button.btn-confirm-submit`;
  }

  /*
    Methods
     */
  /**
     * Set product details
     * @param page {Page} Browser tab
     * @param productData {FakerProduct} Data to set in details form
     * @returns {Promise<void>}
     */
  async setProductDetails(page: Page, productData: FakerProduct): Promise<void> {
    await this.waitForSelectorAndClick(page, this.detailsTabLink);
    await this.setValue(page, this.productReferenceInput, productData.reference);
    await this.setCondition(page, productData);
    if (productData.features.length > 0) {
      const numFeatures = await this.countFeatures(page);

      if (numFeatures) {
        await this.deleteFeatures(page, numFeatures);
      }
      await this.setFeature(page, productData.features);
    }
  }

  /**
     * Set value for EAN 13
     * @param page {Page} Browser tab
     * @param value {string} Value
     * @returns {Promise<void>}
     */
  async setEAN13(page: Page, value: string): Promise<void> {
    await this.setValue(page, this.productEAN13Input, value);
  }

  /**
     * Set value for setISBN
     * @param page {Page} Browser tab
     * @param value {string} Value
     * @returns {Promise<void>}
     */
  async setISBN(page: Page, value: string): Promise<void> {
    await this.setValue(page, this.productISBNInput, value);
  }

  /**
     * Set value for MPN
     * @param page {Page} Browser tab
     * @param value {string} Value
     * @returns {Promise<void>}
     */
  async setMPN(page: Page, value: string): Promise<void> {
    await this.setValue(page, this.productMPNInput, value);
  }

  /**
     * Set value for UPC
     * @param page {Page} Browser tab
     * @param value {string} Value
     * @returns {Promise<void>}
     */
  async setUPC(page: Page, value: string): Promise<void> {
    await this.setValue(page, this.productUPCInput, value);
  }

  /**
     * Get error message in references form
     * @param page {Page} Browser tab
     * @param inputNumber {number} Input number to get error message
     * @returns {Promise<string>}
     */
  async getErrorMessageInReferencesForm(page: Page, inputNumber: number): Promise<string> {
    await boProductsCreatePage.clickOnSaveProductButton(page);

    return this.getTextContent(page, this.referenceFormErrorMessage(inputNumber));
  }

  /**
     * Set feature
     * @param page {Page} Browser tab
     * @param productFeatures {ProductFeatures[]} Data to set on feature form
     * @returns {Promise<void>}
     */
  async setFeature(page: Page, productFeatures: ProductFeatures[]): Promise<void> {
    for (let i: number = 0; i < productFeatures.length; i++) {
      await this.selectByVisibleText(page, this.addFeatureFeatureSelect, productFeatures[i].featureName, true);
      await this.waitForVisibleSelector(page, `${this.addFeatureValueSelect}:not([disabled])`);

      if (productFeatures[i].preDefinedValue) {
        await this.selectByVisibleText(page, this.addFeatureValueSelect, productFeatures[i].preDefinedValue!, true);
      }
      if (productFeatures[i].customizedValueEn || productFeatures[i].customizedValueFr) {
        await this.selectByValue(page, this.addFeatureValueSelect, -1, true);
        if (productFeatures[i].customizedValueEn) {
          await page.locator(this.addFeatureValueButtonLang).click();
          await page.locator(this.addFeatureValueSpanLang('en')).click();
          await this.waitForVisibleSelector(page, this.addFeatureValueInputLang(1));
          await this.setValue(page, this.addFeatureValueInputLang(1), productFeatures[i].customizedValueEn!);
        }
        if (productFeatures[i].customizedValueFr) {
          await page.locator(this.addFeatureValueButtonLang).click();
          await page.locator(this.addFeatureValueSpanLang('fr')).click();
          await this.waitForVisibleSelector(page, this.addFeatureValueInputLang(2));
          await this.setValue(page, this.addFeatureValueInputLang(2), productFeatures[i].customizedValueFr!);
        }
      }

      await this.waitForVisibleSelector(page, `${this.addFeatureButton}:not([disabled])`);
      await page.locator(this.addFeatureButton).click();
    }
  }

  /**
     * Delete all features
     * @param page {Page} Browser tab
     * @param productFeatures {ProductFeatures[]} Data to delete feature
     * @returns {Promise<void>}
     */
  async countFeatures(page: Page): Promise<number> {
    return (await page.locator(this.tableFeaturesRow).count()) - 1;
  }

  /**
     * Delete all features
     * @param page {Page} Browser tab
     * @param productFeatures {ProductFeatures[]} Data to delete feature
     * @returns {Promise<void>}
     */
  async deleteFeatures(page: Page, numFeatures: number): Promise<void> {
    for (let i: number = 0; i < numFeatures; i++) {
      // Why tr:nth-child(2) : It's one-based selector and the first row is hidden ?
      await this.waitForSelectorAndClick(page, this.tableFeaturesBtnDelete(2));
      await this.waitForSelectorAndClick(page, this.confirmDeleteFeatureButton);
    }
  }

  /**
   * Change the value of a feature value row with its edit button
   * @param page {Page} Browser tab
   * @param nth {number} Position of the feature value row, starting at 1
   * @param featureValue {string} Predefined value to pick
   * @returns {Promise<void>}
   */
  async editFeatureValue(page: Page, nth: number, featureValue: string): Promise<void> {
    await this.waitForSelectorAndClick(page, this.tableFeatureValueBtnEdit(nth));
    await this.waitForSelectorAndClick(page, this.featureValueEditorOption(featureValue));
    await this.waitForHiddenSelector(page, this.featureValueEditorOpen);
  }

  /**
   * Turn a feature value row into a custom value with its edit button
   * @param page {Page} Browser tab
   * @param nth {number} Position of the feature value row, starting at 1
   * @returns {Promise<void>}
   */
  async editFeatureValueToCustom(page: Page, nth: number): Promise<void> {
    await this.waitForSelectorAndClick(page, this.tableFeatureValueBtnEdit(nth));
    await this.waitForSelectorAndClick(page, this.featureValueEditorCustomOption);
    await this.waitForHiddenSelector(page, this.featureValueEditorOpen);
  }

  /**
   * Get the value displayed by a predefined feature value row
   * @param page {Page} Browser tab
   * @param nth {number} Position of the feature value row, starting at 1
   * @returns {Promise<string>}
   */
  async getFeatureValueName(page: Page, nth: number): Promise<string> {
    return this.getTextContent(page, this.tableFeatureValuePreview(nth));
  }

  /**
   * Get the custom value of a feature value row in a language
   * @param page {Page} Browser tab
   * @param nth {number} Position of the feature value row, starting at 1
   * @param langId {number} Id of the language
   * @returns {Promise<string>}
   */
  async getFeatureCustomValue(page: Page, nth: number, langId: number): Promise<string> {
    return this.getInputValue(page, this.tableFeatureValueCustomInput(nth, langId));
  }

  /**
   * Set the custom value of a feature value row in the language displayed
   * @param page {Page} Browser tab
   * @param nth {number} Position of the feature value row, starting at 1
   * @param langId {number} Id of the language
   * @param value {string} Value to set
   * @returns {Promise<void>}
   */
  async setFeatureCustomValue(page: Page, nth: number, langId: number, value: string): Promise<void> {
    await this.setValue(page, this.tableFeatureValueCustomInput(nth, langId), value);
  }

  /**
     * Click on "Manage Features"
     * @param page {Page} Browser tab
     * @returns {Promise<Page>}
     */
  async clickonManageFeatures(page: Page): Promise<Page> {
    return this.openLinkWithTargetBlank(page, this.manageFeaturesLink);
  }

  /**
     * Click on manage all files
     * @param page {Page} Browser tab
     * @returns {Promise<Page>}
     */
  async clickOnManageAllFiles(page: Page): Promise<Page> {
    return this.openLinkWithTargetBlank(page, this.manageAllFilesLink);
  }

  /**
     * Search file
     * @param page {Page} Browser tab
     * @param fileName {string} File name to search
     * @returns {Promise<string>}
     */
  async searchFile(page: Page, fileName: string): Promise<string> {
    await this.setValue(page, this.searchFileInput, fileName);
    await page.waitForTimeout(2000);

    return this.getTextContent(page, this.searchFileResult);
  }

  /**
     * Add new file
     * @param page {Page} Browser tab
     * @param productData {FakerProduct} Data to set on add file form
     * @returns {Promise<void>}
     */
  async addNewFile(page: Page, productData: FakerProduct): Promise<void> {
    for (let i: number = 0; i < productData.files.length; i++) {
      await this.waitForSelectorAndClick(page, this.addNewFileButton);

      await this.waitForVisibleSelector(page, this.createFileFrame);

      const newFileFrame: Frame | null = page.frame({name: 'modal-create-product-attachment-iframe'});

      await this.setValue(newFileFrame!, this.fileNameInput, productData.files[i].fileName);
      await this.setValue(newFileFrame!, this.fileDescriptionInput, productData.files[i].description);
      await this.uploadFile(newFileFrame!, this.attachFileButton, productData.files[i].file);
      await newFileFrame!.locator(this.saveFileButton).click();
    }
  }

  /**
     * Delete all files
     * @param page {Page} Browser tab
     * @param productData {FakerProduct} Data to delete file
     * @returns {Promise<void>}
     */
  async deleteFiles(page: Page, productData: FakerProduct): Promise<void> {
    for (let i: number = 0; i < productData.files.length; i++) {
      await this.waitForSelectorAndClick(page, this.deleteFileIcon(i));
      await this.waitForSelectorAndClick(page, this.deleteFileConfirmButton);
    }
  }

  /**
     * Get no file attached message
     * @param page {Page} Browser tab
     * @returns {Promise<string>}
     */
  async getNoFileAttachedMessage(page: Page): Promise<string> {
    return this.getTextContent(page, this.noFileAttachedErrorAlert);
  }

  /**
     * Set condition
     * @param page {Page} Browser tab
     * @param productData {FakerProduct} Data to set condition
     * @returns {Promise<void>}
     */
  async setCondition(page: Page, productData: FakerProduct): Promise<void> {
    await this.setChecked(page, this.displayCondition(productData.displayCondition ? 1 : 0));
    if (productData.displayCondition === true) {
      await this.selectByVisibleText(page, this.productConditionSelect, productData.condition);
    }
  }

  /**
     * Add new customization
     * @param page {Page} Browser tab
     * @param productData {FakerProduct} Data to add customization
     * @returns {Promise<void>}
     */
  async addNewCustomization(page: Page, productCustomization: ProductCustomization): Promise<void> {
    await this.waitForSelectorAndClick(page, this.addNewCustomizationButton);

    const nth = await this.countCustomizations(page);

    await this.setValue(page, this.customizationNameInput(nth), productCustomization.label);
    await this.selectByVisibleText(page, this.customizationTypeSelect(nth), productCustomization.type);
    await this.setChecked(page, this.customizationRequiredButtonStatus(nth, productCustomization.required ? 1 : 0));
  }

  /**
     * Add new customization
     * @param page {Page} Browser tab
     * @param productData {FakerProduct} Data to add customization
     * @returns {Promise<void>}
     */
  async addNewCustomizations(page: Page, productData: FakerProduct): Promise<void> {
    await this.waitForSelectorAndClick(page, this.detailsTabLink);
    for (let i: number = 0; i < productData.customizations.length; i++) {
      await this.addNewCustomization(page, productData.customizations[i]);
    }
  }

  /**
   * Delete all customizations
   * @param page {Page} Browser tab
   * @param productData {FakerProduct|null} Data to delete customizations
   * @returns {Promise<void>}
   */
  async deleteCustomizations(page: Page, productData: FakerProduct|null = null): Promise<void> {
    const numCustomizations: number = productData
      ? productData.customizations.length
      : await page.locator(this.customizationRow).count();

    for (let i: number = 0; i < numCustomizations; i++) {
      await this.deleteCustomizationNth(page, 1);
    }
  }

  /**
   * Delete the nth customization
   * @param page {Page} Browser tab
   * @param nth {number} Nth customization to remove
   * @returns {Promise<void>}
   */
  async deleteCustomizationNth(page: Page, nth: number): Promise<void> {
    await this.waitForSelectorAndClick(page, this.deleteCustomizationIcon(nth));
    await this.waitForSelectorAndClick(page, this.confirmDeleteCustomizationButton);
  }

  /**
   * Returns the number of customizations
   * @param page {Page} Browser tab
   * @returns {Promise<number>}
   */
  async countCustomizations(page: Page): Promise<number> {
    return page.locator(this.customizationRow).count();
  }

  /**
   * Returns the number of customizations
   * @param page {Page} Browser tab
   * @returns {Promise<number>}
   */
  async getCustomizationNth(page: Page, nth: number): Promise<ProductCustomization> {
    return {
      id: parseInt(await page.locator(this.customizationIdentifierInput(nth)).inputValue(), 10),
      label: await page.locator(this.customizationNameInput(nth)).inputValue(),
      required: await page.locator(`${this.customizationRequiredButton(nth)}[checked]`).inputValue() === '1',
      type: await page.locator(this.customizationTypeSelect(nth)).evaluate((select: HTMLSelectElement) => select.value),
    };
  }

  /**
     * @param page {Page}
     * @param inputName {string}
     */
  async getValue(page: Page, inputName: string): Promise<string> {
    switch (inputName) {
      case 'condition':
        return page
          .locator(this.productConditionSelect)
          .evaluate((el: HTMLSelectElement) => el.value);
      case 'mpn':
        return this.getAttributeContent(page, this.productMPNInput, 'value');
      case 'reference':
        return this.getAttributeContent(page, this.productReferenceInput, 'value');
      case 'upc':
        return this.getAttributeContent(page, this.productUPCInput, 'value');
      case 'ean13':
        return this.getAttributeContent(page, this.productEAN13Input, 'value');
      case 'isbn':
        return this.getAttributeContent(page, this.productISBNInput, 'value');
      case 'show_condition':
        return (await this.isChecked(page, this.displayCondition(1))) ? '1' : '0';
      default:
        throw new Error(`Input ${inputName} was not found`);
    }
  }
}

const detailsTab = new DetailsTab();
export {detailsTab, DetailsTab};
