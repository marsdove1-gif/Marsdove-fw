import { spawn } from "node:child_process";

const port = 4199;
const server = spawn(process.execPath, ["server/index.js"], {
  env: { ...process.env, PORT: String(port), SITE_URL: `http://127.0.0.1:${port}` },
  stdio: ["ignore", "pipe", "pipe"]
});

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
try {
  await wait(500);
  const checks = [
    ["/", 200, "Marsdove Furniture | Premium Furniture Nigeria"],
    ["/shop", 200, "Shop Premium Furniture | Marsdove"],
    ["/product/test-sofa", 200, "Test Sofa | Marsdove Furniture"],
    ["/health", 200, '"ok":true'],
    ["/does-not-exist", 404, null]
  ];

  for (const [path, expectedStatus, expectedText] of checks) {
    const response = await fetch(`http://127.0.0.1:${port}${path}`);
    const body = await response.text();
    if (response.status !== expectedStatus) {
      throw new Error(`${path}: expected ${expectedStatus}, got ${response.status}`);
    }
    if (expectedText && !body.includes(expectedText)) {
      throw new Error(`${path}: expected to find ${expectedText}`);
    }
    console.log(`PASS ${path} -> ${response.status}${expectedText ? ` -> ${expectedText}` : ""}`);
  }

  console.log("Framework server smoke test passed.");
} finally {
  server.kill("SIGTERM");
}
