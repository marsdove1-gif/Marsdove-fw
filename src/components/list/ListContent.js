import { _$ } from "../../utils/dom.js";
import Div from '../Div.js';
import Subtitle from '../typography/Subtitle.js';
import Title from '../typography/Title.js';

export default function ListContent({
  title = "",
  subtitle = "",
  className = ""
} = {}) {

  return Div(
    
    {
      className: `
        list-content
        ${className}
      `.trim()
    },

    title &&
      Title(
        
        {
          className:
            "list-title"
            ,level:4
        },
        title
      ),

    subtitle &&
       Subtitle(
        
        {
          className:
            "list-subtitle"
        },
        subtitle
      )
  );

}