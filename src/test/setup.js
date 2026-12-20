import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { MotionGlobalConfig } from "framer-motion";
import { afterEach, beforeEach } from "vitest";

// Jump straight to the end state so exit animations don't keep nodes mounted.
MotionGlobalConfig.skipAnimations = true;

// Node 25+ ships its own `localStorage` global, which hides jsdom's version.
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: globalThis.jsdom.window.localStorage,
});

// Browser APIs jsdom doesn't implement.
window.scrollTo = () => {};
class ObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver = ObserverStub;
globalThis.IntersectionObserver = ObserverStub;

beforeEach(() => {
  localStorage.clear();
  document.body.style.overflow = "";
  window.history.replaceState(null, "", "/");
});

afterEach(cleanup);
