import Div from "../Div.js";
import Input from "../form/inputs/Input.js";
import SearchSuggestion from "./SearchSuggestion.js";
import { ui } from "../../plugins/ecommerce/state/modules/ui.js";
import { get } from "../../plugins/ecommerce/state/helpers.js";

export default function SearchBar() {
  function handleInput(e) {
    const query = e.target.value.trim();
    ui.setSearchQuery(query);

    if (!query) {
      ui.setSearchResults([]);
      return;
    }

    const items = get("products.items") || [];
    const results = items.filter(product => {
      const text = `${product.name || ""} ${product.category || ""} ${product.subCategory || ""}`.toLowerCase();
      return text.includes(query.toLowerCase());
    });

    ui.setSearchResults(results.slice(0, 5));
  }

  return Div(
    { className: "search-bar" },
    Input({
      placeholder: "Search furniture...",
      onInput: handleInput,
      className: "search-input",
      value: ui.getSearchQuery()
    }),
    SearchSuggestion()
  );
}

