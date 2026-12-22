import type FakerGroup from '@data/faker/group';
import {BOBasePagePageInterface} from '@interfaces/BO';
import {type Page} from '@playwright/test';

export interface BOCustomerGroupsCreatePageInterface extends BOBasePagePageInterface {
  readonly invalidDiscountErrorMessage: string;
  readonly invalidNameErrorMessage: string;
  readonly nameRequiredErrorMessage: string;
  readonly pageTitleCreate: string;
  readonly pageTitleEdit: string;

  addCategoryDiscount(page: Page, categoryName: string, reduction: number): Promise<void>;
  createEditGroup(page: Page, groupData: FakerGroup): Promise<string>;
  getCategoryDiscounts(page: Page): Promise<{category: string, reduction: string}[]>;
  getFieldError(page: Page, field: string): Promise<string>;
  getValue(page: Page, inputName: string, languageId?: number): Promise<string>;
  isModuleAuthorized(page: Page, moduleName: string): Promise<boolean>;
  removeCategoryDiscount(page: Page, row: number): Promise<void>;
  saveForm(page: Page): Promise<string>;
  setCategoryDiscountReduction(page: Page, row: number, reduction: number): Promise<void>;
  setDiscount(page: Page, discount: number): Promise<string>;
  setInvalidDiscount(page: Page, groupData: FakerGroup, discount: string): Promise<string>;
  setInvalidName(page: Page, groupData: FakerGroup, name: string): Promise<string>;
  setModuleAuthorized(page: Page, moduleName: string, authorized: boolean): Promise<void>;
  setPriceDisplayMethod(page: Page, priceDisplayMethod: string): Promise<string>;
}
