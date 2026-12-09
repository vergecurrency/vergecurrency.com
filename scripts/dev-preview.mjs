import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";

const folder = path.resolve(".preview");
fs.mkdirSync(folder, { recursive: true });
async function available(port) {
  return new Promise((resolve) => {
    const probe = net.createServer();
    probe.once("error", () => resolve(false));
    probe.listen(port, "127.0.0.1", () => probe.close(() => resolve(true)));
  });
}
let port = 3000;
while (!(await available(port)) && port < 3020) port++;
if (port === 3020) throw new Error("No local preview port is available.");
const log = fs.openSync(path.join(folder, "server.log"), "a");
const errors = fs.openSync(path.join(folder, "server-error.log"), "a");
const child = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "dev",
    "--hostname",
    "127.0.0.1",
    "--port",
    String(port),
  ],
  {
    cwd: process.cwd(),
    detached: true,
    windowsHide: true,
    stdio: ["ignore", log, errors],
  },
);
child.unref();
const url = `http://127.0.0.1:${port}`;
fs.writeFileSync(
  path.join(folder, "server.json"),
  JSON.stringify({ url, port, pid: child.pid }, null, 2),
);
console.log(`Preview started: ${url} (PID ${child.pid})`);
