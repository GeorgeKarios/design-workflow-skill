// MIT. Extracted from the original project and arrival controllers, without app imports.
/** A language swap keeps the settled phones in place. Reduced motion never arms the observer. */
export function initSlideUp(grid, { reduced = matchMedia("(prefers-reduced-motion: reduce)").matches, swapped = false, signal } = {}) {
  if (swapped) grid.classList.add("is-still");
  if (reduced || grid.classList.contains("is-still")) return;
  holdPhones(grid, signal);
}

/** Original observer: a below-screen stage waits until 30% visible and then plays once. */
export function holdPhones(grid, signal) {
  const io = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) {
      io.unobserve(e.target);
      e.target.classList.replace("is-waiting", "is-reached");
    }
  }, { threshold: 0.3 });
  for (const stage of grid.querySelectorAll(".pj-stage")) {
    if (stage.getBoundingClientRect().top < innerHeight) continue;
    stage.classList.add("is-waiting");
    io.observe(stage);
  }
  signal?.addEventListener("abort", () => io.disconnect());
}
