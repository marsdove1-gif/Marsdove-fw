import Div from "../Div.js";
import PageTitle from "./PageTitle.js";
import PageSubtitle from "./PageSubtitle.js";

export default function PageHeader({ title = "", subtitle = "", action = null, ...props } = {}) {
  return Div(props,
    Div({}, PageTitle({ text: title }), subtitle ? PageSubtitle({ text: subtitle }) : null),
    action
  );
}
