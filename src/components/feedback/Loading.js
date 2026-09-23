import Div from "../Div.js";
import { reactive } from "../../helpers/reactive.js";

import {styleCom} from '../.././helpers/styleCom.js';

styleCom("/styles/feedback.css")
export default function Loading() {
  return reactive(
    "ui.loading",
    (feedback) => {

      if (!feedback.active) {
        return document.createComment(
          "not-loading"
        );
      }

      return Div(
        {
          className: `
            feedback loading
            
          `.trim()
        },
        feedback.action ||
        feedback.title ||
        ""
      );
    }
  );
}