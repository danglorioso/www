// Draws the picture each page shows when its link is shared, into public/og.
// Start the site with `astro dev`, then: node scripts/og.mjs [only/this/page ...]
// It photographs the real pages in Chrome, so run it again when a title or a banner changes.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const site = process.env.SITE ?? "http://localhost:4321";
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const port = 9477;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const style = `
  .menu, .social, .foot, .go, .dim, .tape, .leader, .replay, .slide, figcaption, .alerts, .grip, .down, .takeoff button, main:not(:has(.takeoff)) .round, astro-dev-toolbar { display: none !important; }
  body { min-height: 0 !important; height: 630px; overflow: hidden !important; }
  main:not(:has(.takeoff)) { display: flex !important; flex-direction: column; align-items: center; gap: 30px !important; width: 1040px !important; height: 630px; padding: 62px 0 0 !important; }
  main.plain { justify-content: center; padding: 24px 0 0 !important; }
  main:not(:has(.takeoff)) > * { flex: none; width: 1040px; }
  main:not(:has(.takeoff)) > :not(.hello, figure) { display: none !important; }
  .hello { max-width: none !important; margin: 0 !important; }
  .hello h1 { font-size: 72px !important; line-height: 1.05 !important; }
  .hello .role { margin: 14px 0 0 !important; font-size: 31px !important; }
  .plain h1 { font-size: 92px !important; text-wrap: balance; }
  .plain .role { max-width: 860px; margin: 24px auto 0 !important; font-size: 36px !important; text-wrap: balance; }
  figure { margin: 0 !important; }
  figure img.shot { width: 100%; }
`;

const folder = mkdtempSync(join(tmpdir(), "og-"));
const browser = spawn(chrome, ["--headless=new", "--hide-scrollbars", `--remote-debugging-port=${port}`, `--user-data-dir=${folder}`, "about:blank"], { stdio: "ignore" });
try {
  let tab;
  for (let i = 0; i < 60 && !tab; i++) {
    await wait(250);
    tab = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((all) => all.find((t) => t.type === "page")).catch(() => {});
  }
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let n = 0;
  const waiting = {};
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    waiting[m.id]?.(m.result);
  };
  const send = (method, params = {}) => new Promise((r) => ((waiting[++n] = r), ws.send(JSON.stringify({ id: n, method, params }))));
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });

  const map = await fetch(`${site}/sitemap.xml`).then((r) => r.text());
  const all = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.slice(1) || "home");
  const only = process.argv.slice(2);
  for (const page of only.length ? only : all) {
    await send("Page.navigate", { url: `${site}/${page === "home" ? "" : page}` });
    await wait(900);
    await send("Runtime.evaluate", {
      awaitPromise: true,
      expression: `(async () => {
        document.head.append(Object.assign(document.createElement("style"), { textContent: ${JSON.stringify(style)} }));
        const main = document.querySelector("main");
        const hello = main.querySelector(".hello");
        // Home keeps its planes and its photo.
        if (document.querySelector(".takeoff")) return hello.querySelectorAll("p:not(.role)").forEach((p) => p.remove());
        main.prepend(hello);
        // The top pages have no line of their own under the title, so their first sentence is used.
        if (!hello.querySelector(".role")) hello.querySelector("p").className = "role";
        hello.querySelectorAll("p:not(.role)").forEach((p) => p.remove());
        main.classList.toggle("plain", !main.querySelector(":scope > figure"));
        dispatchEvent(new Event("resize"));
        await document.fonts.ready;
        // A hidden picture never loads, so only the ones that show are waited for.
        await Promise.all([...document.images].filter((i) => i.checkVisibility()).map((i) => i.decode().catch(() => {})));
      })()`,
    });
    await wait(2200);
    const { data } = await send("Page.captureScreenshot", { format: "jpeg", quality: 86 });
    const file = `public/og/${page}.jpg`;
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, Buffer.from(data, "base64"));
    console.log(file);
  }
  ws.close();
} finally {
  const gone = new Promise((r) => browser.once("exit", r));
  browser.kill();
  await gone;
  rmSync(folder, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
