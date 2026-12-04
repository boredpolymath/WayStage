const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.WAYSTAGE_BROWSER, headless: true });
  try {
    const source = await fs.readFile("install.js", "utf8");
    const fixture = '<link rel="manifest" href="/WayStage/manifest.webmanifest"><button id="install-app" hidden>Install WayStage</button><p id="install-status" role="status"></p><script src="/install.js"></script>';
    const context = await browser.newContext();
    async function pageFor(mode) {
      const page = await context.newPage();
      await page.addInitScript(mode => {
        window.installCalls = 0;
        Object.defineProperty(navigator, "install", {
          value: mode === "unsupported" ? undefined : async options => {
            window.installTarget = options;
            window.installCalls++;
            if (mode === "cancelled") throw new DOMException("Cancelled", "AbortError");
          }
        });
      }, mode);
      await page.route("https://install.test/**", route => route.fulfill({
        contentType: route.request().url().endsWith(".js") ? "text/javascript" : "text/html",
        body: route.request().url().endsWith(".js") ? source : fixture
      }));
      await page.goto("https://install.test/");
      return page;
    }
    const native = await pageFor("native");
    await native.getByRole("button", { name: "Install WayStage" }).click();
    await native.getByText("WayStage was installed or opened.").waitFor();
    assert.equal(await native.evaluate(() => window.installCalls), 1);
    assert.deepEqual(await native.evaluate(() => window.installTarget), {
      manifest: "https://install.test/WayStage/manifest.webmanifest",
      manifestId: "https://install.test/WayStage/"
    });
    assert(await native.locator("#install-app").isHidden());

    const cancelled = await pageFor("cancelled");
    await cancelled.getByRole("button", { name: "Install WayStage" }).click();
    await cancelled.getByText(/Installation was cancelled/).waitFor();
    assert(await cancelled.locator("#install-app").isVisible());

    const fallback = await pageFor("unsupported");
    assert(await fallback.locator("#install-app").isHidden());
    await fallback.evaluate(() => {
      const event = new Event("beforeinstallprompt", { cancelable: true });
      event.prompt = async () => { window.installCalls++; };
      event.userChoice = Promise.resolve({ outcome: "dismissed" });
      window.dispatchEvent(event);
    });
    await fallback.getByRole("button", { name: "Install WayStage" }).click();
    await fallback.getByText("Installation was dismissed.").waitFor();
    assert.equal(await fallback.evaluate(() => window.installCalls), 1);
    assert(await fallback.locator("#install-app").isHidden());
    const both = await pageFor("native");
    await both.evaluate(() => {
      const event = new Event("beforeinstallprompt", { cancelable: true });
      event.prompt = async () => { window.usedPagePrompt = true; };
      event.userChoice = Promise.resolve({ outcome: "accepted" });
      window.dispatchEvent(event);
    });
    await both.getByRole("button", { name: "Install WayStage" }).click();
    await both.getByText("WayStage is installed.").waitFor();
    assert.equal(await both.evaluate(() => window.usedPagePrompt && window.installCalls === 0), true);
    await cancelled.evaluate(() => window.dispatchEvent(new Event("appinstalled")));
    assert(await cancelled.locator("#install-app").isHidden());
    console.log("Verified native install dispatch, cancellation/retry, deferred-prompt fallback, and installed/unsupported states using isolated API fixtures.");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
