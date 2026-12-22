// Bare-bones vanilla JS starter. Load with `defer` (or type="module").
// The page must keep its core message and CTA working if this file fails.
"use strict";

// Mark JS availability for progressive enhancement (CSS may key off .js).
document.documentElement.classList.add("js");

// Example: lazy-init a below-the-fold widget only when it nears the viewport,
// instead of paying for it during initial load.
const lazyTargets = document.querySelectorAll("[data-lazy-widget]");
if ("IntersectionObserver" in window && lazyTargets.length) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      io.unobserve(entry.target);
      entry.target.dataset.ready = "true";
      // Init the widget here. Keep the handler short (<50 ms) to protect INP;
      // chunk heavy work with scheduler.yield() or setTimeout.
    }
  }, { rootMargin: "200px" });
  lazyTargets.forEach((el) => io.observe(el));
}
