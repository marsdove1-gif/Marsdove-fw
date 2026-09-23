// components/common/Badge.js

import Span from "../Span.js";

export default function Badge({
  value = 0
} = {}) {

  if (!value) {
    return null;
  }

  return Span(
    {
      className:
        "ui-badge"
    },

    String(value)
  );
}