import { _$ } from "../../utils/dom.js";
import { CardFooter } from "./CardFooter.js";
import { CardHeader } from "./CardHeader.js";
import { CardBody } from "./CardBody.js";

export default function Card(props = {}, ...children) {
  return _$("div", props, ...children);
}
Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
export { CardHeader, CardBody, CardFooter };
