import { Router } from "../../router/md-router.js";
import GhostButton from "../buttons/GhostButton.js";
import Icon from "./Icon.js";
import A from '../A.js';

export default function IconButton(props = {}, ...children) {
  const {
    icon = "shopping-cart",
    route = "/",
    type,
    href,
    className = ""
  } = props;

if (href) {
  return A({
    href,
  },
    GhostButton({
      className: `primary-text icon-btn ${className}`.trim(),

    },Icon({
      name: icon,
      type
    }))
  )
}
  return GhostButton(
    {
      className: `primary-text icon-btn ${className}`.trim(),

      onClick: () => Router.navigate(route)
    },

    Icon({
      name: icon,
      type
    }),

    ...children
  );
}