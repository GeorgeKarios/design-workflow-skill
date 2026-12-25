// MIT. Standalone regressions adapted from the original slide-up behaviour checks.
import test from "node:test";
import assert from "node:assert/strict";
import { initSlideUp } from "./phone-cards.mjs";
function classes() { const values = new Set(); return { add: x => values.add(x), contains: x => values.has(x), replace: (a, b) => { if (values.delete(a)) values.add(b); } }; }
function harness() {
  const old = { observer: globalThis.IntersectionObserver, height: globalThis.innerHeight };
  let callback, options, disconnected = false; const observed = new Set();
  globalThis.innerHeight = 600;
  globalThis.IntersectionObserver = class { constructor(cb, opts) { callback = cb; options = opts; } observe(e) { observed.add(e); } unobserve(e) { observed.delete(e); } disconnect() { disconnected = true; observed.clear(); } };
  const stages = [200, 800].map(top => ({ classList: classes(), getBoundingClientRect: () => ({ top }) }));
  const grid = { classList: classes(), querySelectorAll: () => stages };
  return { grid, stages, observed, get options() { return options; }, get disconnected() { return disconnected; }, reach: target => callback([{ target, isIntersecting: true }]), restore: () => { globalThis.IntersectionObserver = old.observer; globalThis.innerHeight = old.height; } };
}
test("a below-screen stage waits until 30% visible, then unobserves and reveals once", () => {
  const h = harness(); try { initSlideUp(h.grid, { reduced: false }); assert.equal(h.options.threshold, .3); assert.equal(h.stages[0].classList.contains("is-waiting"), false); assert.equal(h.stages[1].classList.contains("is-waiting"), true); assert.equal(h.observed.size, 1); h.reach(h.stages[1]); assert.equal(h.stages[1].classList.contains("is-reached"), true); assert.equal(h.stages[1].classList.contains("is-waiting"), false); assert.equal(h.observed.size, 0); } finally { h.restore(); }
});
test("reduced motion never waits for the observer", () => { const h = harness(); try { initSlideUp(h.grid, { reduced: true }); assert.equal(h.options, undefined); assert.equal(h.stages[1].classList.contains("is-waiting"), false); } finally { h.restore(); } });
test("a language swap marks the grid settled without replaying", () => { const h = harness(); try { initSlideUp(h.grid, { reduced: false, swapped: true }); assert.equal(h.grid.classList.contains("is-still"), true); assert.equal(h.options, undefined); } finally { h.restore(); } });
test("removing the host page disconnects the observer", () => { const h = harness(); try { const controller = new AbortController(); initSlideUp(h.grid, { reduced: false, signal: controller.signal }); controller.abort(); assert.equal(h.disconnected, true); } finally { h.restore(); } });
