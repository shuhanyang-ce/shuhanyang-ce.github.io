// Check on initial navigation and on back/forward cache restores, never while reading.
(() => {
  const current = Number(document.currentScript.dataset.version);
  window.addEventListener("pageshow", async () => {
    const page = new URL(location.href);
    try {
      const response = await fetch("/site-version.txt", { cache: "no-cache", credentials: "omit" });
      if (!response.ok) return;
      const latest = Number(await response.text());
      if (!Number.isSafeInteger(latest) || latest <= current || page.href !== location.href) return;
      // Visit a fresh URL just once, even if a CDN edge is still catching up.
      if (page.searchParams.get("v") === String(latest)) return;
      page.searchParams.set("v", String(latest));
      location.replace(page.href);
    } catch {
      // The existing page stays usable when offline.
    }
  });
})();
