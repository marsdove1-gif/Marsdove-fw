import Div from "../Div.js";
import { reactive } from "../../helpers/reactive.js";

import {styleCom} from '../.././helpers/styleCom.js';

styleCom("/styles/feedback.css")
export default function Feedback() {
  return reactive(
    "ui.feedback",
    (feedback) => {

      if (!feedback) {
        return document.createComment(
          "no-feedback"
        );
      }

      return Div(
        {
          className: `
            feedback
            ${feedback.type || ""}
          `.trim()
        },
        feedback.message ||
        feedback.title ||
        ""
      );
    }
  );
}