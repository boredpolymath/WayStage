const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const files = ["index.html", "analytics.js", "analytics.css", "styles.css", "app-data.js", "install.js", "manifest.webmanifest"];
const dist = path.resolve("dist");
fs.mkdirSync(dist, { recursive: true });
for (const name of files) fs.copyFileSync(name, path.join(dist, name));
fs.cpSync("waystage-icons", path.join(dist, "waystage-icons"), { recursive: true });
const version = crypto.createHash("sha256");
for (const name of [...files, "sw.js"]) version.update(fs.readFileSync(name));
for (const name of fs.readdirSync("waystage-icons").sort()) {
  version.update(fs.readFileSync(path.join("waystage-icons", name)));
}
const worker = fs.readFileSync("sw.js", "utf8").replace("__CACHE_VERSION__", version.digest("hex").slice(0, 16));
fs.writeFileSync(path.join(dist, "sw.js"), worker);
fs.writeFileSync(path.join(dist, ".nojekyll"), "");
console.log("Built WayStage into dist/.");
