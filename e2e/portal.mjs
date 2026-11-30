// Green Flux: real browser test of the portal (home, guard, 3 roles, report, sign out).
// Usage: node e2e/portal.mjs <dist folder>   (PLAYWRIGHT = path of the module, CHROME_PATH = chromium)
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(process.argv[2] || "dist");
const pw = process.env.PLAYWRIGHT || "playwright";
const { chromium } = await import(pw.includes(":") ? pathToFileURL(pw).href : pw);
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".ico": "image/x-icon" };
const server = http.createServer((req, res) => {
  let f = path.join(root, decodeURIComponent(req.url.split("?")[0]));
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(root, "index.html");
  res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}/`;

let ok = 0, ko = 0;
const check = (n, c, x = "") => { c ? ok++ : ko++; console.log(`${c ? "✅" : "❌"} ${n}${x ? "  → " + x : ""}`); };
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1366, height: 860 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => { if (m.type() === "error" && !/powerbi|frame|Refused|ERR_|net::/i.test(m.text())) errors.push(m.text()); });
// Power BI is not loaded during the test: the frame address is checked instead.
await page.route(/powerbi\.com/, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "<p>Power BI</p>" }));

const roles = [
  ["Maintenance Manager", "9225c6c3-174e-42f2-bd7c-fd9379f2cdd9"],
  ["Emission Efficiency Engineer", "e1c3c680-c9c6-4860-8955-e2b6c5968818"],
  ["Energy Efficiency Engineer", "1b1a4e84-453f-4ca0-ab6a-ca3303fc7777"],
];
try {
  await page.goto(base + "#/home", { waitUntil: "networkidle" });
  check("home page without sign-in", (await page.locator("h1.gf-title").innerText()).includes("Green Flux"));
  check("3 role cards", (await page.locator(".gf-role").count()) === 3);
  check("tab title", (await page.title()).includes("Green Flux"));
  check("signature in the footer", (await page.locator(".gf-footer").innerText()).includes("Saïd Mhamdi"));
  check("no template menu left", !(await page.locator("app-navigation").innerText()).match(/Button|Badges|Apex|Sample/i));

  await page.goto(base + "#/report", { waitUntil: "networkidle" });
  await page.waitForURL(/auth\/signin/, { timeout: 2000 }).catch(() => {});
  check("report without sign-in → sign-in page", page.url().includes("/auth/signin") && page.url().includes("next="), page.url());

  await page.fill('input[name="username"]', "nobody@x.tn"); await page.fill('input[name="password"]', "0000");
  await page.click('button[type="submit"]');
  check("wrong password refused", (await page.locator(".text-danger").innerText()).includes("Invalid"));

  for (const [role, id] of roles) {
    await page.goto(base + "#/auth/signin", { waitUntil: "networkidle" });
    await page.locator(".gf-demo button", { hasText: role }).click();
    await page.click('button[type="submit"]');
    await page.waitForURL(/#\/report/);
    const src = await page.locator(".gf-frame iframe").getAttribute("src");
    check(`${role}: their own Power BI report`, src && src.includes(id));
    check(`${role}: role shown in the top bar`, (await page.locator(".gf-user").innerText()).includes(role));
    await page.reload({ waitUntil: "networkidle" });
    check(`${role}: session kept after reload`, (await page.locator("h1.gf-report-title").innerText()).includes(role));
    await page.goto(base + "#/auth/signin", { waitUntil: "networkidle" });
    await page.waitForURL(/#\/report/, { timeout: 2000 }).catch(() => {});
    check(`${role}: signed in → sign-in page sends to the report`, page.url().includes("#/report"));
    await page.locator(".gf-report-head button", { hasText: "Sign out" }).click();
    await page.waitForURL(/auth\/signin/);
  }
  await page.goto(base + "#/report", { waitUntil: "networkidle" });
  check("after sign out the report is closed again", page.url().includes("/auth/signin"));
  const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await m.goto(base + "#/home", { waitUntil: "networkidle" });
  const over = await m.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check("mobile: no horizontal overflow", over <= 1, `${over} px`);
  check("no JavaScript error", errors.length === 0, errors.slice(0, 2).join(" | "));
  await page.screenshot({ path: path.join(process.env.TEMP || ".", "greenflux-report.png") });
} finally {
  await browser.close();
  server.close();
}
console.log(`\n${ok} OK, ${ko} failed`);
process.exit(ko ? 1 : 0);
