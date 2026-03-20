#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const source = path.join(root, "dist", "ui");
const target = path.resolve(root, "..", "ui");

if (!fs.existsSync(source)) {
  console.error(`missing build output at ${source}`);
  process.exit(1);
}

if (process.platform === "win32") {
  fs.mkdirSync(target, { recursive: true });
  const result = spawnSync("robocopy", [source, target, "/MIR"], {
    stdio: "inherit",
    shell: true,
  });

  if (result.status === null || result.status >= 8) {
    process.exit(result.status === null ? 1 : result.status);
  }
} else {
  fs.rmSync(target, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.cpSync(source, target, { recursive: true });
}

console.log(`published embedded UI from ${source} to ${target}`);
