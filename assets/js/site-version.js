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

// One zoom instance serves every image. Limit only the two TRB graphics.
document.addEventListener("medium-zoom:open", ({ target, detail }) => {
  const poster = target.matches('img[src*="/trb-2027-"]');
  const { clientWidth: w, clientHeight: h } = document.documentElement;
  const x = Math.max((w - 1200) / 2, w * (w < 576 ? 0.02 : 0.06));
  const y = h * 0.1;
  detail.zoom.update({ container: poster ? { left: x, right: x, top: y, bottom: y } : null });
}, true);
