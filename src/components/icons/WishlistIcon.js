import { reactive }
from "../../helpers/reactive.js";

import IconButton
from "./IconButton.js";

import Badge
from "../common/Badge.js";

import { wishlist }
from "../../plugins/ecommerce/state/modules/wishlist.js";

export default function WishlistIcon() {

  return IconButton({
    icon: "heart",
    href: "/wishlist",
    className: "wishlist-icon-btn"
  });
}