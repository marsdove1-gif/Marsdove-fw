import Div from "../Div.js";
import { overlay } from "../../plugins/ecommerce/state/modules/overlay/index.js";

function renderAlert(item) {
  return Div(
    { className: "md-overlay md-alert" },
    Div(
      { className: "md-card" },
      Div({}, item.title || "Alert"),
      Div({}, item.message || ""),
      Div(
        { className: "md-actions" },
        Div({ className: "btn confirm", onClick: item.onClose }, "OK")
      )
    )
  );
}

function renderConfirm(item) {
  return Div(
    { className: "md-overlay md-confirm" },
    Div(
      { className: "md-card" },
      Div({}, item.title || "Confirm"),
      Div({}, item.message || ""),
      Div(
        { className: "md-actions" },
        Div({ className: "btn cancel", onClick: item.onCancel }, "Cancel"),
        Div({ className: "btn confirm", onClick: item.onConfirm }, "Confirm")
      )
    )
  );
}

function renderMenu(item) {
  return Div(
    { className: "md-overlay md-menu" },
    Div(
      { className: "md-card" },
      ...(item.items || []).map(option =>
        Div(
          {
            className: "menu-item",
            onClick: () => item.onSelect?.(option)
          },
          option?.label ?? option?.name ?? String(option)
        )
      )
    )
  );
}

function renderPage(item) {
  return typeof item.component === "function"
    ? item.component(item.props || {})
    : null;
}

export default function OverlayManager() {
  const active = overlay.getActive();
  if (!active) return null;

  switch (active.type) {
    case "alert": return renderAlert(active);
    case "confirm": return renderConfirm(active);
    case "menu": return renderMenu(active);
    case "page": return renderPage(active);
    default: return null;
  }
}
