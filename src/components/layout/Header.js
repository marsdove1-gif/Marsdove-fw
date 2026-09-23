import Div from "../Div.js";
import WishlistIcon from "../icons/IconButton.js"
import SearchBar from "./SearchBar.js";

import CartIcon from '../cart/CartIcon.js';
import Logo from "../Logo.js";
import Icon from '../icons/Icon.js';
import {styleCom} from '../.././helpers/styleCom.js';
import IconButton from '../icons/IconButton.js';

styleCom("/styles/header.css")
export default function Header() {
  return Div(
    { className: "site-header" },

    Div(
      { className: "header-top" },

      Div(
        { className: "header-left" },
        Icon({ name: "bars" }),
        Logo()
      ),

      Div(
        { className: "header-right" }
        ,
        IconButton({
          icon:"whatsapp",
          type:"brands fa-lg",
          href:"https://wa.me/+2349122154145"
          
        }),
        CartIcon()
        
      
      )
    ),

    Div(
      { className: "header-bottom" },
      SearchBar()
    )
  );
}