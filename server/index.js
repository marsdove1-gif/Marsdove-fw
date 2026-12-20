import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "./createServer.js";
import { routeManifest } from "../src/router/manifest.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const server = createServer({ root, routeManifest });
server.listen(server.site.port, server.site.host, () => console.log(`Marsdove server running at ${server.site.siteUrl}`));

export { server };
export { createServer } from "./createServer.js";
