const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.WAYSTAGE_BROWSER, headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(pathToFileURL(resolve("index.html")).href);
    await page.getByRole("button", { name: "Sign in to edit" }).click();
    await page.getByLabel("Account name").fill("Release director");
    await page.getByLabel("Password", { exact: true }).fill("release-example-password");
    await page.getByLabel("Workshop role").selectOption("Game Director");
    await page.getByRole("button", { name: "Create lead account" }).click();
    await page.getByRole("button", { name: "Account for Release director" }).waitFor();
    await page.getByRole("heading", { name: "No projects yet", exact: true }).waitFor();
    const openSample = page.getByRole("button", { name: "Open sample workspace", exact: true });
    await openSample.click();
    await page.reload();
    await page.getByRole("heading", { name: "Tidewatch", exact: true }).waitFor();

    const geometry = () => page.evaluate(() => {
      const box = selector => document.querySelector(selector).getBoundingClientRect().toJSON();
      return { header: box(".top"), bottom: box(".mobile-bottom-nav") };
    });
    const initialGeometry = await geometry();
    await page.locator("#shell").evaluate(element => element.scrollTop = element.scrollHeight);
    assert.deepEqual(await geometry(), initialGeometry);
    await page.locator("#shell").evaluate(element => element.scrollTop = 0);
    await page.getByLabel("Browse categories").selectOption("category:Required Features");
    assert.equal(await page.locator(".card").count(), 3);
    await page.getByLabel("Browse categories").selectOption("board");
    await page.getByRole("group", { name: "Card layout" }).getByRole("button", { name: "List", exact: true }).click();
    const aligned = await page.evaluate(() => {
      const toggle = document.querySelector(".layout-control").getBoundingClientRect();
      const toolbar = document.querySelector(".view-controls").getBoundingClientRect();
      return Math.abs(toggle.right - toolbar.right) < 1;
    });
    assert(aligned);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
    const savedProjects = () => page.evaluate(() => JSON.parse(localStorage.getItem("big-board-workspace-v1")).projects);
    const projectsBeforeClose = await savedProjects();
    const closeSample = page.getByRole("button", { name: "Close sample workspace", exact: true });
    await closeSample.click();
    await page.getByRole("heading", { name: "No project open", exact: true }).waitFor();
    await page.reload();
    await page.getByRole("heading", { name: "No project open", exact: true }).waitFor();
    assert.deepEqual(await savedProjects(), projectsBeforeClose);
    await openSample.click();
    assert.equal(await page.locator(".card").count(), 14);

    const backup = async () => {
      await page.getByRole("button", { name: "Backup", exact: true }).click();
      const dialog = page.getByRole("dialog", { name: "Backup and restore" });
      const downloaded = page.waitForEvent("download");
      await dialog.getByRole("button", { name: "Download workspace backup" }).click();
      const download = await downloaded;
      return JSON.parse(await fs.readFile(await download.path(), "utf8"));
    };
    const original = await backup();
    assert.equal(original.version, 1);
    assert.equal(original.workspace.projects[0].board.cards.length, 14);
    assert(!JSON.stringify(original).includes("release-example-password"));
    const before = await page.evaluate(() => localStorage.getItem("big-board-workspace-v1"));
    const invalid = structuredClone(original);
    invalid.workspace.projects[0].board.cards[0].promises = ["missing"];
    await page.getByLabel("Restore from JSON").setInputFiles({
      name: "invalid.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(invalid))
    });
    await page.getByRole("alert").filter({ hasText: "Cannot restore" }).waitFor();
    assert.equal(await page.evaluate(() => localStorage.getItem("big-board-workspace-v1")), before);
    await page.getByLabel("Restore from JSON").setInputFiles({
      name: "backup.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(original))
    });
    const restore = page.getByRole("dialog", { name: "Restore projects" });
    await restore.getByRole("button", { name: "Restore projects", exact: true }).waitFor();
    await restore.getByRole("button", { name: "Cancel", exact: true }).click();
    assert.equal(await page.evaluate(() => localStorage.getItem("big-board-workspace-v1")), before);
    await page.getByRole("button", { name: "Backup", exact: true }).click();
    await page.getByLabel("Restore from JSON").setInputFiles({
      name: "backup.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(original))
    });
    await restore.getByRole("button", { name: "Restore projects", exact: true }).click();
    await page.getByRole("heading", { name: "Tidewatch (restored)", exact: true }).waitFor();
    await page.reload();
    await page.getByRole("heading", { name: "Tidewatch (restored)", exact: true }).waitFor();
    const restored = await page.evaluate(() => JSON.parse(localStorage.getItem("big-board-workspace-v1")));
    assert.equal(restored.projects.length, 2);
    assert.deepEqual(restored.projects[0].board.cards, restored.projects[1].board.cards);

    await page.evaluate(() => {
      window.originalSetItem = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key === "big-board-workspace-v1") throw new DOMException("Quota exceeded", "QuotaExceededError");
        return window.originalSetItem.call(this, key, value);
      };
    });
    await page.locator("#board-action").click();
    await page.getByLabel("Title", { exact: true }).fill("Survives a failed save");
    await page.getByRole("button", { name: "Create card", exact: true }).click();
    await page.locator("#save-warning").waitFor();
    assert(await page.getByRole("button", { name: /Survives a failed save/ }).isVisible());
    await page.evaluate(() => Storage.prototype.setItem = window.originalSetItem);
    await page.getByRole("button", { name: "Retry save" }).click();
    await page.locator("#save-warning").waitFor({ state: "hidden" });
    await page.reload();
    assert(await page.getByRole("button", { name: /Survives a failed save/ }).isVisible());

    // Literal user text must remain text after export and restore.
    const textBackup = structuredClone(original);
    textBackup.workspace.projects[0].name = '<img src=x onerror="window.injected=true">';
    await page.getByRole("button", { name: "Backup", exact: true }).click();
    await page.getByLabel("Restore from JSON").setInputFiles({
      name: "text.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(textBackup))
    });
    assert.equal(await page.locator("#dialog-body img").count(), 0);
    assert.equal(await page.evaluate(() => window.injected), undefined);
    await page.getByRole("dialog", { name: "Restore projects" }).getByRole("button", { name: "Cancel", exact: true }).click();
    await page.evaluate(() => localStorage.setItem("big-board-workspace-v1", "{broken-json"));
    await page.reload();
    await page.getByText(/saved workspace could not be opened/).waitFor();
    await openSample.click();
    await page.getByRole("heading", { name: "Tidewatch", exact: true }).waitFor();
    assert.equal(await page.evaluate(() => localStorage.getItem("big-board-workspace-v1")), "{broken-json");
    await page.getByRole("button", { name: "Backup", exact: true }).click();
    const rawDownload = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download unreadable saved data" }).click();
    assert.equal(await fs.readFile(await (await rawDownload).path(), "utf8"), "{broken-json");
    await page.getByLabel("Restore from JSON").setInputFiles({
      name: "recovery.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(original))
    });
    await page.getByLabel("I downloaded the unreadable saved data before replacing it.").check();
    await page.getByRole("dialog", { name: "Restore projects" }).getByRole("button", { name: "Restore projects", exact: true }).click();
    await page.getByText("Restored 1 project.").waitFor();
    await page.reload();
    assert.equal(await page.locator(".card").count(), 14);
    assert.deepEqual(errors, []);
    console.log("Passed backup/restore validation, cancellation, relationships, failed-save recovery, safe text, and fixed mobile navigation.");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
