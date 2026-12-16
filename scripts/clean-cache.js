const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const cacheNames = fs
  .readdirSync(projectRoot, { withFileTypes: true })
  .filter(
    (entry) =>
      entry.isDirectory() &&
      (entry.name === ".next" || entry.name.startsWith(".next-stale-")),
  )
  .map((entry) => entry.name);

for (const name of cacheNames) {
  const target = path.resolve(projectRoot, name);
  if (path.dirname(target) !== projectRoot) {
    throw new Error(`Refusing to remove path outside the project: ${target}`);
  }
  fs.rmSync(target, { recursive: true, force: true });
  console.log(`Removed generated cache: ${name}`);
}

if (cacheNames.length === 0) {
  console.log("No production or stale Next.js cache found.");
}

console.log("Kept .next-port-3000 so the running development server is untouched.");
