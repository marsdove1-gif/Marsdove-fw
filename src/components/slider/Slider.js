import Div from "../Div.js";

import { reactive }
from "../../helpers/reactive.js";

import { slider }
from "../../plugins/ecommerce/state/modules/slider.js";
import {styleCom} from '../.././helpers/styleCom.js';

styleCom("/styles/slider.css")
export default function Slider({
  id,
  slides = []
}) {

  slider.create(id);

  return reactive(
    `slider.${id}.index`,

    () => {

      const index =
        slider.getIndex(id);

      return Div(
        {
          className:
            "slider"
        },

        Div(
          {
            className:
              "slider-track",

            style: `
              transform:
              translateX(
                -${index * 100}%
              );
            `
          },

          ...slides.map(
            slide =>
              Div(
                {
                  className:
                    "slider-slide"
                },

                slide
              )
          )
        ),

        Div(
          {
            className:
              "slider-controls"
          },

          Div(
            {
              className:
                "slider-arrow",

              onClick() {

                slider.prev(
                  id,
                  slides.length
                );
              }
            },

            "‹"
          ),

          Div(
            {
              className:
                "slider-arrow",

              onClick() {

                slider.next(
                  id,
                  slides.length
                );
              }
            },

            "›"
          )
        )
      );
    }
  );
}