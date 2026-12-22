import type {BOCustomerGroupsViewPageInterface} from '@interfaces/BO/shopParameters/customerSettings/groups/view';

/* eslint-disable global-require, @typescript-eslint/no-require-imports, @typescript-eslint/no-var-requires */
function requirePage(): BOCustomerGroupsViewPageInterface {
  return require('@versions/develop/pages/BO/shopParameters/customerSettings/groups/view');
}
/* eslint-enable global-require, @typescript-eslint/no-require-imports, @typescript-eslint/no-var-requires */

export default requirePage();
