import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

type CaptureTarget = {
  slug: string;
  url: string;
};

const targets: CaptureTarget[] = [
  { slug: "getir-cilingir", url: "https://getircilingir.com.tr" },
  { slug: "imzamotor", url: "https://imzamotor.com" },
  { slug: "donusum-rehberi", url: "https://donusumrehberi.net" },
  { slug: "dogan-airbag", url: "https://doganairbag.com.tr" },
  { slug: "ortakaya-oto-kurtarici", url: "https://ortakayaotokurtarici.com" },
  { slug: "halef-yapi", url: "https://www.halefyapi.com/" },
  { slug: "yunus-oto-kurtarma", url: "https://yunusotokurtarma.com.tr/" },
];

const outputDir = path.join(process.cwd(), "public", "case-studies");

async function captureScreenshots() {
  await mkdir(outputDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1600, height: 1000 },
    deviceScaleFactor: 1,
  });

  const successes: string[] = [];
  const failures: string[] = [];

  try {
    for (const target of targets) {
      const page = await context.newPage();
      const outputPath = path.join(outputDir, `${target.slug}.png`);
      try {
        console.log(`Capturing: ${target.url}`);
        await page.goto(target.url, {
          waitUntil: "domcontentloaded",
          timeout: 60_000,
        });
        await page.waitForTimeout(3_000);
        await page.screenshot({
          path: outputPath,
          fullPage: false,
        });
        successes.push(target.slug);
        console.log(`Saved: ${outputPath}`);
      } catch (error) {
        failures.push(target.slug);
        const message =
          error instanceof Error ? error.message : "Unknown capture error";
        console.error(`[capture-failed] ${target.slug}: ${message}`);
      } finally {
        await page.close();
      }
    }
  } finally {
    await context.close();
    await browser.close();
  }

  console.log(`Capture complete. Success: ${successes.length}, Failed: ${failures.length}`);
  if (failures.length) {
    console.log(`Failed slugs: ${failures.join(", ")}`);
  }
}

captureScreenshots().catch((error) => {
  const message = error instanceof Error ? error.message : "Unknown fatal error";
  console.error(`[capture-fatal] ${message}`);
  process.exitCode = 0;
});
