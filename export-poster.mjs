import { chromium } from "playwright";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(__dirname, "poster-v2.html");
const outPath = path.join(__dirname, "poster-今日手气.jpg");

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1080, height: 1920 },
  deviceScaleFactor: 2,
});
await page.goto(`file://${htmlPath}`, { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
await page.screenshot({
  path: outPath,
  type: "jpeg",
  quality: 94,
  fullPage: false,
});
await browser.close();
console.log("exported", outPath);
