#!/usr/bin/env node

const { spawnSync } = require("child_process");
const path = require("path");

const args = process.argv.slice(2);
const env = { ...process.env };
const command =
  process.platform === "win32"
    ? [process.env.ComSpec || "cmd.exe", ["/d", "/s", "/c", "npx", "-p", "node@16", "node", ".\\node_modules\\@angular\\cli\\bin\\ng", ...args]]
    : ["npx", ["-p", "node@16", "node", "./node_modules/@angular/cli/bin/ng", ...args]];

const result = spawnSync(
  command[0],
  command[1],
  {
    cwd: path.resolve(__dirname, ".."),
    env,
    stdio: "inherit",
  }
);

if (result.error) {
  console.error(result.error.message);
}

process.exit(result.status === null ? 1 : result.status);
