import { spawn } from "node:child_process";

function start(command, args, name) {
  const child = spawn(command, args, {
    stdio: "inherit",
    shell: true,
    env: process.env,
  });

  child.on("exit", (code) => {
    if (code && code !== 0) {
      console.error(`${name} exited with code ${code}`);
      process.exit(code);
    }
  });

  return child;
}

const api = start("node", ["server.js"], "API");
const web = start("npx", ["vite", "--host", "0.0.0.0", "--port", "5175"], "Vite");

function shutdown(signal) {
  api.kill(signal);
  web.kill(signal);
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
