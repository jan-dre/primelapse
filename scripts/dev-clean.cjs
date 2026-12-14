const { spawn, execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const nextDir = path.join(root, ".next-dev");
const port = 3000;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function killPort(p) {
  try {
    // Locale-independent: match listen sockets (remote 0.0.0.0:0 or [::]:0), not LISTENING text
    const out = execSync(`netstat -ano | findstr ":${p}"`, {
      encoding: "utf8",
      stdio: ["pipe", "pipe", "ignore"],
    });
    const pids = new Set();
    const localPort = new RegExp(`:${p}\\s+`);
    for (const line of out.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!localPort.test(trimmed)) continue;
      if (!/\s0\.0\.0\.0:0\s+/.test(trimmed) && !/\s\[::\]:0\s+/.test(trimmed)) continue;
      const parts = trimmed.split(/\s+/);
      const pid = parts[parts.length - 1];
      if (pid && /^\d+$/.test(pid) && pid !== "0") pids.add(pid);
    }
    for (const pid of pids) {
      try {
        execSync(`taskkill /F /PID ${pid}`, { stdio: "ignore" });
        console.log(`Stopped process ${pid} on port ${p}`);
      } catch {
        // already gone
      }
    }
  } catch {
    // nothing listening
  }
}

async function main() {
  killPort(port);
  await sleep(800);

  try {
    fs.rmSync(nextDir, { recursive: true, force: true });
    console.log("Removed .next-dev cache");
  } catch {
    // fine
  }

  await sleep(500);

  console.log(`Starting http://localhost:${port}/de ...`);

  const child = spawn("npx", ["next", "dev", "-p", String(port)], {
    cwd: root,
    stdio: "inherit",
    shell: true,
  });

  child.on("exit", (code) => process.exit(code ?? 0));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
