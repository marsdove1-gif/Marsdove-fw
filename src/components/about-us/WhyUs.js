import ServiceCard from "../card/ServiceCard.js"

import Feature from '../feature/Feature.js';
import Div from '../Div.js';

export default function WhyUs(){
  
  
  return Feature(
      {
        title: "Why Choose Marsdove"
      },

      Div(
        { className: "services-grid" },

        ServiceCard({
          icon: "truck",
          title: "Fast Delivery",
          description:
            "Fast and careful delivery across Nigeria."
        }),

        ServiceCard({
          icon: "shield",
          title: "Secure Payments",
          description:
            "Pay on delivery or pay before delivery securely."
        }),

        ServiceCard({
          icon: "pen-ruler",
          title: "Custom Orders",
          description:
            "We build furniture based on your exact design."
        }),

        ServiceCard({
          icon: "gift",
          title: "Referral Rewards",
          description:
            "Earn money when people buy through your link."
        })
      )
    )

}