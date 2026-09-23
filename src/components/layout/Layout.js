import Div from "../Div.js"
import Feedback  from "../notification/Feedback.js"
import Loading  from "../feedback/Loading.js"
import Header from "./Header.js"
import Footer from "../footer/Footer.js"
import PageLoader
from "../loading/PageLoader.js";
import {styleCom} from '../.././helpers/styleCom.js';

styleCom("/styles/theme.css")
styleCom("/styles/product.css")
export default function Layout(
  pageContent
) {

  return Div(
    {
      className:
        "site-layout"
    },

    Header(),

    Feedback(),
    Loading(),
    PageLoader(),
    Div(
      {
        className:
          "site-content"
      },

      pageContent
    ),

    Footer()
  );
}