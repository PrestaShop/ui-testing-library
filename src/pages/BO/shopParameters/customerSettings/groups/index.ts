import type {BOCustomerGroupsPageInterface} from '@interfaces/BO/shopParameters/customerSettings/groups';
import testContext from '@utils/test';
import semver from 'semver';

const psVersion = testContext.getPSVersion();

/* eslint-disable global-require, @typescript-eslint/no-require-imports, @typescript-eslint/no-var-requires */
function requirePage(): BOCustomerGroupsPageInterface {
  if (semver.lt(psVersion, '9.3.0')) {
    return require('@versions/9.2/pages/BO/shopParameters/customerSettings/groups').boCustomerGroupsPage;
  }
  return require('@versions/develop/pages/BO/shopParameters/customerSettings/groups').boCustomerGroupsPage;
}
/* eslint-enable global-require, @typescript-eslint/no-require-imports, @typescript-eslint/no-var-requires */

export default requirePage();
