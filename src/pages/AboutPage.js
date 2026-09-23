import Page from "../components/page/Page.js";
import Div from "../components/Div.js";

import OurValue
from "../components/brands/OurValue.js";

import WhyUs
from "../components/about-us/WhyUs.js";

import HeroCard
from "../components/card/HeroCard.js";

import Feature
from "../components/feature/Feature.js";

import FounderSection
from "../components/brands/FounderSection.js";

import ContactCard
from "../components/card/ContactCard.js";

export default function AboutPage() {

return Page(
{
className:
"about-page"
},

/* ======================
   HERO
====================== */

HeroCard({
  title:
    "Furniture Shopping Without The Stress",

  subtitle:
    "Browse quality furniture from your phone, place your order in minutes, and get it delivered with confidence. Marsdove helps Nigerians furnish homes, offices, and spaces without the usual hassle of endless searching, uncertainty, and unreliable vendors.",

  buttonText:
    "Shop Collection",

  href:
    "/shop",

  image:
    "/images/about-hero.jpg"
}),

/* ======================
   FOUNDER STORY
====================== */

Feature(
  {
    title:
      "Our Story"
  },

  FounderSection({
    image:
      "/images/placeholder/225f4c968155fcd81cc89182f673583b.jpg",

    name:
      "Mecus Ventures",

    role:
      "Founder & CEO",

    story:
      "Marsdove started from a simple observation: too many people in Nigeria struggle to find furniture they can trust. Customers often deal with poor communication, delayed deliveries, and products that look different from what was advertised. Marsdove was created to change that experience by combining quality furniture, honest service, and a smoother way to shop from anywhere."
  })
),

/* ======================
   OUR PROMISE
====================== */

OurValue(),

/* ======================
   WHY CHOOSE US
====================== */

WhyUs(),

/* ======================
   CONTACT
====================== */

Feature(
  {
    title:
      "Reach Us"
  },

  Div(
    {
      className:
        "contact-grid"
    },

    ContactCard({
      icon:
        "whatsapp",

      iconType:
        "brands",

      title:
        "WhatsApp",

      value:
        "091 221 541 45",

      href:
        "https://wa.me/2349122154145"
    }),

    ContactCard({
      icon:
        "envelope",

      title:
        "Email",

      value:
        "marsdove1@gmail.com",

      href:
        "mailto:marsdove1@gmail.com"
    }),

    ContactCard({
      icon:
        "location-dot",

      title:
        "Location",

      value:
        "Serving customers across Nigeria"
    })
  )
)

);
}