import Div from "../../Div.js";

export default function ConfirmRenderer(overlay) {
  return Div(
    { className: "md-overlay md-confirm" },

    Div({ className: "md-card" },

      Div({}, overlay.title || "Confirm"),

      Div({}, overlay.message || ""),

      Div({ className: "md-actions" },

        Div({
          className: "btn cancel",
          onClick: overlay.onCancel
        }, "Cancel"),

        Div({
          className: "btn confirm",
          onClick: overlay.onConfirm
        }, "Confirm")

      )
    )
  );
}