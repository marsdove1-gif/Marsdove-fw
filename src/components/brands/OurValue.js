import Div from "../Div.js";

import Feature
from "../feature/Feature.js";

import StatCard
from "../card/StatCard.js";

export default function OurValue() {

return Feature(
{
title:
"What You Can Expect"
},

Div(
  {
    className:
      "stats-grid"
  },

  StatCard({
    value:
      "Reliable",

    label:
      "Clear communication from order to delivery"
  }),

  StatCard({
    value:
      "Flexible",

    label:
      "Payment options that fit your budget"
  }),

  StatCard({
    value:
      "Nationwide",

    label:
      "Furniture delivery across Nigeria"
  })
)

);
}