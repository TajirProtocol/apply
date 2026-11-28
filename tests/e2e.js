// End-to-end test of the page in headless Chromium. The form backend is replaced by a local mock,
// so nothing is sent to the real backend. Run: NODE_PATH=$(npm root -g) node tests/e2e.js
const { chromium } = require("playwright");
const http = require("http");
const fs = require("fs");
const path = require("path");
const assert = require("assert");

const ROOT = path.resolve(__dirname, "..");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
const ISO = "2026-12-01T12:00:00.000Z";
const ISO2 = "2026-12-02T12:30:00.000Z";

const SCHEMA = {
  p1: { title: "Application", desc: "Intro", pages: 1, items: [
    { ty: "TEXT", t: "Email", req: 1, pg: 0 },
    { ty: "MULTIPLE_CHOICE", t: "Experience", ch: ["Yes", "No"], req: 1, pg: 0 } ] },
  p2: { title: "More", pages: 1, items: [{ ty: "PARAGRAPH_TEXT", t: "Notes", req: 0, pg: 0 }] },
};

function serve() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
      if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        const index = path.join(ROOT, "index.html");
        if (new URL(req.url, "http://x").pathname === "/") {
          res.writeHead(200, { "content-type": "text/html" });
          return res.end(fs.readFileSync(index));
        }
        res.writeHead(404);
        return res.end();
      }
      res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
      res.end(fs.readFileSync(file));
    });
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

async function main() {
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const calls = [];
  const external = [];
  const errors = [];
  let kycUrl = "javascript:alert(1)";

  await page.addInitScript(() => {
    window.__csp = [];
    document.addEventListener("securitypolicyviolation", (e) => window.__csp.push(e.violatedDirective + " " + e.blockedURI));
  });
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (/Content Security Policy|Refused to/i.test(m.text())) errors.push(m.text()); });
  page.on("request", (r) => { if (!r.url().startsWith(base)) external.push(r.url()); });
  await page.route("https://script.google.com/**", async (route) => {
    const body = JSON.parse(route.request().postData());
    calls.push(body.a);
    const replies = {
      schema: SCHEMA,
      submit1: { ok: true, t: "tok1" },
      submit2: { ok: true, url: kycUrl },
      status: { s: "booked", iso: ISO, name: "Sam", lang: "en" },
      manage: { ok: true, lang: "en", cur: ISO, slots: [ISO, ISO2], plat: "WhatsApp", wa: "+46701234567" },
      save: { r: "ok" },
    };
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(replies[body.a]) });
  });
  const csp = () => page.evaluate(() => window.__csp);

  // Language chooser, then the English form.
  await page.goto(base);
  await page.waitForSelector(".lang a");
  assert.deepStrictEqual(await page.$$eval(".lang a", (a) => a.map((x) => x.getAttribute("href"))), ["?l=ar", "?l=en"]);
  await page.click("text=English");
  await page.waitForSelector("text=Application");
  assert.strictEqual(await page.getAttribute("html", "dir"), "ltr");

  // Required fields are enforced in the page.
  await page.click("button.btn");
  assert.ok(await page.isVisible(".msg"), "missing required fields must show the message");
  await page.fill("input[type=email]", "a@example.com");
  await page.check("input[value=Yes]");
  await page.click("button.btn");
  await page.waitForSelector("text=More");

  // A non-https verification link is refused, an https one becomes the button.
  await page.click("button.btn");
  await page.waitForSelector(".msg", { state: "visible" });
  assert.strictEqual(await page.$("a.btn"), null, "javascript: link must not be rendered");
  kycUrl = "https://magic.veriff.me/v/test";
  await page.click("button.btn");
  await page.waitForSelector("a.btn");
  assert.strictEqual(await page.getAttribute("a.btn", "href"), kycUrl);
  assert.deepStrictEqual(calls, ["schema", "submit1", "submit2", "submit2"]);

  // The self-hosted font is used.
  await page.evaluate(() => document.fonts.ready);
  assert.ok(await page.evaluate(() => document.fonts.check('16px "IBM Plex Sans Arabic"')), "font not loaded");
  const fontFiles = await page.evaluate(() => performance.getEntriesByType("resource").map((e) => e.name).filter((n) => n.endsWith(".woff2")));
  assert.ok(fontFiles.length > 0 && fontFiles.every((n) => n.startsWith(base)), "fonts must come from this site");

  // Status page after verification.
  await page.goto(base + "?done=tok1&l=en");
  await page.waitForSelector(".slot b");
  assert.match(await page.textContent("h2"), /Thank you, Sam/);

  // Manage page: WhatsApp row uses inline styles set from script, which the policy must allow.
  await page.goto(base + "?m=tok1&l=en");
  await page.waitForSelector("text=Manage your call");
  assert.strictEqual(await page.$eval("input[type=tel]", (i) => getComputedStyle(i.parentElement).display), "flex");
  await page.click("button.btn");
  await page.waitForSelector("text=Saved.");

  // Arabic form.
  await page.goto(base + "?l=ar");
  await page.waitForSelector("text=Application");
  assert.strictEqual(await page.getAttribute("html", "dir"), "rtl");

  assert.deepStrictEqual(await csp(), [], "Content Security Policy violations");
  assert.deepStrictEqual(errors, [], "page errors");
  const other = external.filter((u) => !u.startsWith("https://script.google.com/"));
  assert.deepStrictEqual(other, [], "requests to other sites");
  await browser.close();
  server.close();
  console.log("e2e OK: chooser, form, https link check, font, status, manage, Arabic, CSP clean");
}

main().catch((e) => { console.error(e); process.exit(1); });
