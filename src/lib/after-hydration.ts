/**
 * Runs `fn` once the page has loaded and the browser is idle, which is after React has
 * finished hydrating every Suspense boundary. Motion code uses it so GSAP's inline
 * styles never land on elements React is still hydrating (a hydration mismatch).
 * Returns a cancel function.
 */
export function afterHydration(fn: () => void) {
  let idle = 0;
  let timer = 0;
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    fn();
  };
  const schedule = () => {
    if ("requestIdleCallback" in window) idle = window.requestIdleCallback(run, { timeout: 1200 });
    else timer = setTimeout(run, 200) as unknown as number;
  };
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
  return () => {
    done = true;
    window.removeEventListener("load", schedule);
    if (idle) window.cancelIdleCallback(idle);
    window.clearTimeout(timer);
  };
}
