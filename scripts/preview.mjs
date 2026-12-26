// Builds the site for plain Node and serves it, to check a production build locally.
// The default `build` targets the Lovable host, which `vite preview` cannot serve.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

if (existsSync(".env")) process.loadEnvFile(".env");
process.env.NITRO_PRESET = "node-server";

const require = createRequire(import.meta.url);
const vite = path.join(path.dirname(require.resolve("vite/package.json")), "bin", "vite.js");
const build = spawnSync(process.execPath, [vite, "build"], { stdio: "inherit" });
if (build.status !== 0) process.exit(build.status ?? 1);

process.env.PORT ??= "4173";
await import(pathToFileURL(path.resolve(".output/server/index.mjs")).href);
console.log(`Preview ready at http://localhost:${process.env.PORT}`);
