import {FoModalWishlistPageInterface} from '@interfaces/FO/modal/wishlist';
import {FoModalWishlistPage as FoModalWishlistPageClassic} from '@versions/develop/pages/FO/classic/modal/wishlist';

class FoModalWishlistPage extends FoModalWishlistPageClassic implements FoModalWishlistPageInterface {
  /**
   * @constructs
   * Setting up texts and selectors to use on wishlist modal
   */
  constructor() {
    super('hummingbird');

    // Modal "Add to"
    // 4.x renders a div, 5.0 a link
    this.modalAddToCreateNewList = `${this.modalAddTo} .modal-footer .wishlist-add-to-new`;

    // Toast: the one of the module (4.x) or of the theme (5.0)
    this.toastText = '.wishlist-toast.isActive .wishlist-toast-text, #js-toast-container .toast.show .toast-body';
  }
}

const foModalWishlistPage = new FoModalWishlistPage();
export {foModalWishlistPage, FoModalWishlistPage};
