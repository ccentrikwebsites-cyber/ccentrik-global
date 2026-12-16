const path = require("path");
const { startServer } = require("next/dist/server/lib/start-server");

// Keep the development URL deterministic and reachable by port-forwarding
// tools. Next must never silently fall back to 3001 when 3000 is occupied.
const port = 3000;
const hostname = "0.0.0.0";

process.env.NODE_ENV = "development";
process.env.NEXT_DIST_DIR = ".next-port-3000";

console.log(`Starting Ccentrik on http://localhost:${port} (forward port ${port})`);

startServer({
  dir: path.resolve(__dirname, ".."),
  isDev: true,
  hostname,
  port,
  allowRetry: false,
}).catch((error) => {
  if (error && error.code === "EADDRINUSE") {
    console.error(
      `Port ${port} is already in use. Stop the existing process and run npm run dev again.`,
    );
  } else {
    console.error("Failed to start the Ccentrik development server.");
    console.error(error);
  }
  process.exit(1);
});
