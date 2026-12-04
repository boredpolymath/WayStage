/* Offer installation only through a browser-supported consent flow. */
(() => {
  const button = document.getElementById("install-app");
  const status = document.getElementById("install-status");
  const standalone = window.matchMedia("(display-mode: standalone)");
  const manifest = document.querySelector('link[rel="manifest"]');
  const target = manifest && {
    manifest: manifest.href,
    manifestId: new URL("/WayStage/", manifest.href).href
  };
  let promptEvent;
  let installed = standalone.matches || navigator.standalone === true;
  const supportsNativeInstall = location.protocol === "https:" &&
    window === window.top && target && typeof navigator.install === "function";

  function updateButton() {
    button.hidden = installed || !(supportsNativeInstall || promptEvent);
  }

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    promptEvent = event;
    updateButton();
  });
  window.addEventListener("appinstalled", () => {
    installed = true;
    promptEvent = undefined;
    status.textContent = "WayStage is installed.";
    updateButton();
  });
  standalone.addEventListener("change", event => {
    installed = event.matches;
    updateButton();
  });
  button.addEventListener("click", async () => {
    if (button.getAttribute("aria-disabled") === "true") return;
    button.setAttribute("aria-disabled", "true");
    status.textContent = "";
    try {
      if (promptEvent) {
        const request = promptEvent;
        promptEvent = undefined;
        updateButton();
        await request.prompt();
        const choice = await request.userChoice;
        installed = choice.outcome === "accepted";
        status.textContent = installed ? "WayStage is installed." : "Installation was dismissed.";
      } else if (supportsNativeInstall) {
        await navigator.install(target);
        installed = true;
        status.textContent = "WayStage was installed or opened.";
      }
    } catch (error) {
      status.textContent = error.name === "AbortError" ?
        "Installation was cancelled or could not complete. You can try again." :
        "Installation could not start. Open Installation help for browser options.";
    } finally {
      button.removeAttribute("aria-disabled");
      updateButton();
    }
  });
  updateButton();
})();
