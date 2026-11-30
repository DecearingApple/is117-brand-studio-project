import { readdir, stat } from "node:fs/promises";
import path from "node:path";

const scriptPath = "/__dev/reload.js";
const eventsPath = "/__dev/events";
const clientScript = `(() => {
  const changes = new EventSource("${eventsPath}");
  changes.addEventListener("change", () => window.location.reload());
})();`;

async function getSnapshot(directory) {
  const snapshot = new Map();

  async function walk(currentDirectory) {
    const entries = await readdir(currentDirectory, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue;
      const fullPath = path.join(currentDirectory, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath);
      } else {
        const fileInfo = await stat(fullPath);
        snapshot.set(path.relative(directory, fullPath), fileInfo.mtimeMs);
      }
    }
  }

  await walk(directory);
  return snapshot;
}

export function createDevelopmentReload(publicRoot) {
  const clients = new Set();
  let pending;
  let previousSnapshot;
  let lastPollingError;

  const notifyClients = () => {
    clearTimeout(pending);
    pending = setTimeout(() => {
      for (const response of clients) {
        response.write("event: change\ndata: saved\n\n");
      }
    }, 100);
    pending.unref();
  };

  const poll = async () => {
    const nextSnapshot = await getSnapshot(publicRoot);
    if (!previousSnapshot || snapshotChanged(previousSnapshot, nextSnapshot)) {
      previousSnapshot = nextSnapshot;
      notifyClients();
    }
    lastPollingError = undefined;
  };

  const interval = setInterval(() => {
    poll().catch((error) => {
      const message = error instanceof Error ? error.message : String(error);
      if (message !== lastPollingError) {
        console.error(`Automatic browser refresh polling failed: ${message}`);
        lastPollingError = message;
      }
    });
  }, 200);
  interval.unref();

  return {
    inject(content) {
      const script = `<script src="${scriptPath}" defer></script>`;
      const html = content.toString("utf8");
      return /<\/head\s*>/i.test(html)
        ? html.replace(/<\/head\s*>/i, `${script}</head>`)
        : `${html}${script}`;
    },
    handle(pathname, request, response) {
      if (![scriptPath, eventsPath].includes(pathname)) return false;
      response.writeHead(200, {
        "Content-Type":
          pathname === scriptPath
            ? "text/javascript; charset=utf-8"
            : "text/event-stream",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      });
      if (request.method === "HEAD") {
        response.end();
      } else if (pathname === scriptPath) {
        response.end(clientScript);
      } else {
        response.write(": connected\n\n");
        clients.add(response);
        request.on("close", () => clients.delete(response));
      }
      return true;
    },
    close() {
      clearInterval(interval);
      clearTimeout(pending);
      for (const response of clients) response.end();
      clients.clear();
    },
  };
}

function snapshotChanged(previousSnapshot, nextSnapshot) {
  if (previousSnapshot.size !== nextSnapshot.size) return true;
  for (const [relativePath, previousTime] of previousSnapshot) {
    if (!nextSnapshot.has(relativePath)) return true;
    if (nextSnapshot.get(relativePath) !== previousTime) return true;
  }
  return false;
}
