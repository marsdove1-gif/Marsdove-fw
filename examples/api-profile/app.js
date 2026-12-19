import { createApp, createRouter, Div, Heading } from "../../src/index.js";
import { ProfilePage } from "./pages/profile.js";

const app = createApp({ name: "Profile Example", root: "#root" });
app.mount();

const router = createRouter();
router.setConfig({ appName: "Profile Example" });
router.register("/users/:userId", ProfilePage, {
  title: ({ params }) => `User ${params.userId}`
});
router.set404(({ path }) => Div({}, Heading({ level: 1 }, `No page for ${path}`)));
router.start();
