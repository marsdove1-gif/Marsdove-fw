import start from "./src/app.js";

window.addEventListener("DOMContentLoaded", () => {
  start().catch(error => {
    console.error("Marsdove failed to boot", error);
  });
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js")
      .then(() => console.log("Marsdove SW active 🚀"))
      .catch(error => console.warn("Marsdove SW failed:", error));
  });
}
