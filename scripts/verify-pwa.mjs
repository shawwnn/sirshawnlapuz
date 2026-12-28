import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { extname, join, resolve, sep } from "node:path";

// Run after pnpm build. CHROME_PATH can select another Chromium executable.
const chromePath = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const root = resolve("dist");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webmanifest": "application/manifest+json" };
let revised = false;
const server = createServer(async (request, response) => {
  const pathname = new URL(request.url, "http://localhost").pathname;
  const file = resolve(root, "." + (pathname === "/" ? "/index.html" : pathname));
  if (!file.startsWith(root + sep)) { response.writeHead(403).end(); return; }
  try {
    let body = await readFile(file);
    if (pathname === "/sw.js" && revised) {
      body = Buffer.from(body.toString().replace(/shawn-portfolio-[a-f0-9]+/, "shawn-portfolio-testrevision"));
    }
    response.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream", "Cache-Control": "no-cache" }).end(body);
  } catch {
    if (/^\/(projects|case-studies)\/[^/.]+\/?$/.test(pathname)) {
      response.writeHead(200, { "Content-Type": "text/html" }).end(await readFile(join(root, "index.html")));
    } else response.writeHead(404).end();
  }
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const profile = await mkdtemp(join(tmpdir(), "portfolio-chrome-"));
const chrome = spawn(chromePath, ["--headless", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--disable-background-networking", "about:blank"]);
let socket;
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
try {
  const endpoint = await new Promise((resolve, reject) => {
    let output = "";
    const timer = setTimeout(() => reject(new Error("Chrome startup timed out: " + output.slice(-500))), 20000);
    chrome.on("error", error => { clearTimeout(timer); reject(error); });
    chrome.on("exit", code => { clearTimeout(timer); reject(new Error(`Chrome exited ${code}: ${output.slice(-500)}`)); });
    chrome.stderr.on("data", chunk => {
      output += chunk;
      const match = output.match(/DevTools listening on (ws:\/\/\S+)/);
      if (match) { clearTimeout(timer); resolve(match[1]); }
    });
  });
  socket = new WebSocket(endpoint);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let nextId = 0;
  const pending = new Map();
  socket.onmessage = event => {
    const message = JSON.parse(event.data);
    if (!pending.has(message.id)) return;
    const { resolve, reject, timer } = pending.get(message.id);
    clearTimeout(timer);
    pending.delete(message.id);
    if (message.error) reject(new Error(message.error.message)); else resolve(message.result);
  };
  function send(method, params = {}, sessionId) {
    return new Promise((resolve, reject) => {
      const id = ++nextId;
      const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Timed out: ${method}`)); }, 20000);
      pending.set(id, { resolve, reject, timer });
      socket.send(JSON.stringify({ id, method, params, sessionId }));
    });
  }
  async function openPage() {
    const { targetId } = await send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
    await send("Page.enable", {}, sessionId);
    await send("Network.enable", {}, sessionId);
    return { targetId, sessionId };
  }
  let page = await openPage();
  const call = (method, params) => send(method, params, page.sessionId);
  async function evaluate(expression) {
    const result = await call("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  }
  async function until(expression) {
    for (let i = 0; i < 100; i++) {
      try { if (await evaluate(expression)) return; } catch { /* Navigation may replace the context. */ }
      await delay(200);
    }
    throw new Error("Condition timed out: " + expression);
  }
  await call("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await call("Page.navigate", { url: origin });
  await until("document.title === 'Shawn Lapuz Developer Portfolio' && !!document.querySelector('h1')");
  await until("!!navigator.serviceWorker.controller");
  async function screenshot(name) {
    if (!process.env.PWA_SCREENSHOT_DIR) return;
    const { data } = await call("Page.captureScreenshot", { format: "png" });
    await writeFile(join(process.env.PWA_SCREENSHOT_DIR, name + ".png"), Buffer.from(data, "base64"));
  }
  await screenshot("desktop");
  await call("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await until("window.innerWidth === 390");
  assert(await evaluate("document.documentElement.scrollWidth <= window.innerWidth"));
  await screenshot("mobile");
  await call("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  console.log("Desktop and mobile layout bounds passed.");
  assert.equal(await evaluate("document.querySelector('link[rel=apple-touch-icon]').getAttribute('href')"), "/apple-touch-icon.png");
  assert.equal(await evaluate("new Promise(resolve => { const img = new Image(); img.onload = () => resolve(img.naturalWidth === 180 && img.naturalHeight === 180); img.onerror = () => resolve(false); img.src = '/apple-touch-icon.png'; })"), true);
  const manifest = await call("Page.getAppManifest");
  assert.equal(JSON.parse(manifest.data).display, "standalone");
  const installability = await call("Page.getInstallabilityErrors");
  assert.deepEqual(installability.installabilityErrors, []);
  console.log("Manifest and Chromium installability passed.");
  const cached = await evaluate("caches.keys().then(k => caches.open(k.find(x => x.startsWith('shawn-portfolio-')))).then(c => c.keys()).then(r => r.map(x => new URL(x.url).pathname))");
  assert(cached.includes("/index.html"));
  assert(cached.includes("/apple-touch-icon.png"));
  assert(!cached.some(path => path.endsWith(".pdf") || path.includes("/archive/")));
  await call("Network.emulateNetworkConditions", { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
  await call("Page.navigate", { url: origin + "/projects/scrabble-ai-assistant" });
  await until("location.pathname === '/projects/scrabble-ai-assistant' && document.querySelector('h1')?.textContent.includes('Scrabble')");
  await until("Array.from(document.images).some(i => i.complete && i.naturalWidth > 0 && i.src.includes('scrabble'))");
  for (const [slug, title] of [["song-key-finder", "SongKeyFinder"], ["silence-cutter", "Silence Cutter"]]) {
    await call("Page.navigate", { url: origin + "/projects/" + slug });
    await until(`location.pathname === '/projects/${slug}' && document.querySelector('h1')?.textContent.includes('${title}')`);
    await until("Array.from(document.images).some(i => i.complete && i.naturalWidth > 0 && i.src.includes('/images/projects/'))");
  }
  await call("Page.navigate", { url: origin });
  await until("location.pathname === '/' && !!document.querySelector('h1')");
  assert.equal(await evaluate("fetch('/certificates/cs50-python-harvard-shawn-lapuz.pdf').then(() => true, () => false)"), false);
  console.log("Offline home, all project details and images passed; PDFs remain online-only.");
  await call("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  revised = true;
  await evaluate("navigator.serviceWorker.getRegistration().then(r => r.update()).then(() => true)");
  await until("navigator.serviceWorker.getRegistration().then(r => !!r.waiting)");
  await send("Target.closeTarget", { targetId: page.targetId });
  await delay(1500);
  page = await openPage();
  await call("Page.navigate", { url: origin });
  await until("navigator.serviceWorker.controller && caches.keys().then(k => k.includes('shawn-portfolio-testrevision') && !k.some(x => x.startsWith('shawn-portfolio-') && x !== 'shawn-portfolio-testrevision'))");
  console.log("Waiting update and old-cache cleanup passed.");
} finally {
  socket?.close();
  chrome.kill();
  await new Promise(resolve => server.close(resolve));
  await delay(500);
  await rm(profile, { recursive: true, force: true });
}
