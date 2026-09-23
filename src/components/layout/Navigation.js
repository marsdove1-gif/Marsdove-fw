import Div from "../Div.js";
import Text from "../typography/Text.js";
import { Router } from "../../router/md-router.js";

function NavLink(label, path) {
  return Text(
    {
      className: "nav-link",
      onClick: () => Router.navigate(path)
    },
    label
  );
}

export default function Navigation() {
  return Div(
    { className: "navigation" },
    NavLink("Home", "/"),
    NavLink("Shop", "/shop")
  );
}
