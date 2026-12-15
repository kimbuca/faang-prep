const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..", "problems");

function readMeta(dir) {
  const file = path.join(ROOT, dir, "meta.json");
  if (!fs.existsSync(file)) return null;
  return { dir, ...JSON.parse(fs.readFileSync(file, "utf8")) };
}

function allProblems() {
  if (!fs.existsSync(ROOT)) return [];
  return fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => readMeta(d.name))
    .filter(Boolean)
    .sort((a, b) => a.id - b.id);
}

module.exports = { ROOT, allProblems };
