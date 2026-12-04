const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  assert(process.env.WAYSTAGE_URL, "Set WAYSTAGE_URL to the deployed HTTPS app URL.");
  const browser = await chromium.launch({ executablePath: process.env.WAYSTAGE_BROWSER, headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    page.setDefaultTimeout(20000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const response = await page.goto(process.env.WAYSTAGE_URL);
    assert.equal(response.status(), 200);
    assert.equal(new URL(page.url()).protocol, "https:");
    await page.getByRole("heading", { name: "No projects yet", exact: true }).waitFor();
    assert.equal(await page.title(), "WayStage");
    assert.equal(await page.locator(".card").count(), 0);
    await page.getByRole("button", { name: "Open sample workspace", exact: true }).click();
    assert.equal((await page.title()).toLowerCase(), "waystage · tidewatch");
    assert.equal(await page.locator(".card").count(), 14);
    assert.equal(await page.locator("body").evaluate(body => getComputedStyle(body).backgroundColor), "rgb(16, 21, 29)");
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    const manifest = await page.evaluate(async () => {
      const response = await fetch(document.querySelector('link[rel="manifest"]').href);
      return response.json();
    });
    assert.equal(manifest.name, "WayStage");
    assert.equal(manifest.display, "standalone");
    assert.equal(manifest.id, "/WayStage/");
    const diagnostics = await context.newCDPSession(page);
    const appManifest = await diagnostics.send("Page.getAppManifest");
    assert.deepEqual(appManifest.errors, []);
    assert.equal(appManifest.manifest.id, new URL("/WayStage/", page.url()).href);
    assert.deepEqual((await diagnostics.send("Page.getInstallabilityErrors")).installabilityErrors, []);
    if(await page.evaluate(() => typeof navigator.install === "function")){
      assert(await page.getByRole("button", { name: "Install WayStage", exact: true }).isVisible());
    }
    assert.equal(manifest.icons.length, 2);
    await page.getByRole("button", { name: "Sign in to edit" }).click();
    await page.getByLabel("Account name").fill("Hosted release check");
    await page.getByLabel("Password", { exact: true }).fill("hosted-example-password");
    await page.getByLabel("Workshop role").selectOption("Project Lead");
    await page.getByRole("button", { name: "Create lead account" }).click();
    await page.getByRole("button", { name: "Account for Hosted release check" }).waitFor();
    await context.setOffline(true);
    await page.reload();
    await page.getByRole("button", { name: "Account for Hosted release check" }).waitFor();
    await page.getByRole("button", { name: /New project/ }).click();
    await page.getByLabel("Project name", { exact: true }).fill("Offline verification");
    await page.getByRole("button", { name: "Create project", exact: true }).click();
    await page.getByRole("heading", { name: "Offline verification", exact: true }).waitFor();
    await page.reload();
    await page.getByRole("heading", { name: "Offline verification", exact: true }).waitFor();
    await context.setOffline(false);
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("button", { name: "Guide", exact: true }).click();
    await page.getByRole("heading", { name: "Category guide", exact: true }).waitFor();
    assert.deepEqual(errors, []);
    console.log("Verified live HTTPS app, stylesheet, icons manifest, service-worker control, offline reopening and editing, and mobile routing.");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
