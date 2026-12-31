export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const between = (t, a, b) => { const c = clamp((t - a) / (b - a)); return c * c * (3 - 2 * c); };
export const mix = (a, b, k) => a + (b - a) * k;
export const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mixC = (a, b, k) => a.map((v, i) => mix(v, b[i], k));
export const css = (c, a = 1) => `rgb(${c.map(Math.round).join(" ")} / ${a})`;
/** Value from [[time, value], …], eased between keys. */
export const key = (ks, t, m = mix) => { let i = 0; while (i < ks.length - 2 && t >= ks[i + 1][0]) i++; return m(ks[i][1], ks[i + 1][1], between(t, ks[i][0], ks[i + 1][0])); };
export const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Calls frame(t 0..count, seconds, dt) while scrolling through `root`. */
export function scroller(root, count, frame) {
  let t = 0, last = performance.now(), first = true;
  const loop = (now) => {
    const r = root.getBoundingClientRect(), goal = clamp(-r.top / (r.height - innerHeight)) * count, dt = Math.min(0.2, (now - last) / 1000);
    last = now; t = first || still ? goal : t + (goal - t) * (1 - Math.exp(-dt * 7)); first = false;
    frame(t, now / 1000, dt); requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
export function canvas(c, onsize, cap = 2) {
  const ctx = c.getContext("2d"), s = { ctx, w: 1, h: 1, dpr: 1 };
  const fit = () => { s.dpr = Math.min(devicePixelRatio || 1, cap); s.w = c.clientWidth; s.h = c.clientHeight; c.width = s.w * s.dpr; c.height = s.h * s.dpr; onsize?.(s); };
  new ResizeObserver(fit).observe(c); fit(); return s;
}
const here = location.pathname;
const nav = document.createElement("nav"); nav.className = "switch"; nav.setAttribute("aria-label", "Dizaynlar");
nav.innerHTML = [["/lab/index.html", "Hammasi"], ["/uz", "1"], ["/lab/burchak.html", "2"], ["/lab/kod.html", "3"], ["/lab/kun.html", "4"]].map(([h, l]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ""}>${l}</a>`).join("");
if (!here.endsWith("index.html")) document.body.append(nav);
