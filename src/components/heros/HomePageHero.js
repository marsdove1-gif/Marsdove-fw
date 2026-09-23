import HeroCard from "../card/HeroCard.js";

export default function HomePageHero() {

  return HeroCard({
    title:
      "The Future of Furniture Shopping in Nigeria",

    subtitle:
      "Built to connect modern homes with quality furniture, trusted vendors, and a simpler shopping experience from discovery to delivery.",

    buttonText:
      "Explore Collection",

    href:
      "/shop"
  });

}