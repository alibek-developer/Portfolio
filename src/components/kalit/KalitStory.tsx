"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { FULL, PINS, READY_MADE, RIGHT, SHEAR, between, clamp, edgePath, keyPath, pinFoot, pinLength } from "@/lib/kalit";

const OUT = -17;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const RIGHT_KEY = keyPath(RIGHT), READY_KEY = keyPath(READY_MADE);

/**
 * One drawing, driven by scroll. Story time t rests on whole numbers:
 * 0 ready-made key, 1 the lock's pins, 2 the line they ask for, 3 cutting, 4 testing, 5 open.
 */
export function KalitStory({ pins, children }: { pins: string[]; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = (s: string) => el.querySelector<SVGElement>(s)!, all = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
    const svg = q("svg"), chapters = all("[data-chapter]"), labels = all(".k-pin-label"), last = chapters.length - 1;
    const world = Array.from(el.querySelectorAll<SVGGElement>("[data-world]")), upper = q("#k-upper"), over = q("[data-over]"), lower = q("#k-lower"), shapes = q("#k-shapes"), lock = Array.from(el.querySelectorAll<SVGGElement>("[data-lock]"));
    const walls = Array.from(el.querySelectorAll<SVGRectElement>("[data-wall]")), feet = Array.from(el.querySelectorAll<SVGGElement>("[data-foot]")), drivers = Array.from(el.querySelectorAll<SVGGElement>("[data-driver]")), key = q("#k-key"), waste = q("#k-waste"), scrap = q(".k-waste"), line = q("#k-line"), cutter = q("#k-cutter"), shear = q("#k-shear");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)"), page = el.closest<HTMLElement>(".kalit"), end = document.getElementById("aloqa");
    let raf = 0, t = -1, then = 0, seen = true, start = 0, shape = "", W = 1, H = 1, u = 1, ox = 0, oy = 0, pan = 0;

    const fit = () => {
      W = svg.clientWidth; H = svg.clientHeight;
      const narrow = W < 768, text = narrow ? Math.min(410, H * 0.54) : Math.max(270, H * 0.34), room = H - 88 - text;
      u = narrow ? Math.min(W / 11.2, room / 6.2) : Math.min(W / 15.6, room / 6.2);
      ox = narrow ? u * 0.5 : Math.max(W * 0.046 + 4.5 * u, (W - 15 * u) / 2 + 4.5 * u);
      oy = 88 + room / 2 + 2.05 * u;
      const y = (v: number) => oy - v * u;
      const paper = (id: string, a: number, b: number) => { const r = q(id); r.setAttribute("y", `${a}`); r.setAttribute("height", `${Math.max(0, b - a)}`); };
      paper("#k-paper-up", -10, y(SHEAR) + 0.5); paper("#k-paper-low", y(SHEAR), H + 10);
      el.style.setProperty("--text-top", `${y(-1.05) + 18}px`);
      pan = W / 2 - (ox + 5.2 * u);
      labels.forEach((l, i) => { l.style.left = `${ox + pan + PINS[i] * u}px`; l.style.top = `${y(-1.05)}px`; l.style.width = `${1.5 * u}px`; });
      shape = "";
    };

    const draw = (now: number) => {
      const intro = still.matches ? 1 : clamp((now - start) / 1300), age = (now - start) / 1000;
      // the ready-made key slides in, then tries twice and gets nowhere
      const tries = still.matches || t > 0.2 ? 0 : 0.16 * Math.sin(age * 26) * (Math.exp(-(((age - 1.75) * 5) ** 2)) + Math.exp(-(((age - 2.5) * 5) ** 2)));
      const wrong = t < 0.98, shift = wrong ? mix(-9 * (1 - intro) ** 3 + tries, OUT, between(t, 0.42, 0.95)) : t < 3.45 ? 0 : t < 3.66 ? OUT * between(t, 3.45, 3.64) : mix(OUT, 0, between(t, 3.68, 4.2));
      const lockAway = between(t, 2.3, 2.55) - between(t, 3.5, 3.68), lift = between(t, 1.45, 1.8) * (t < 3 ? 1 : 0), cut = mix(10.6, -0.2, clamp((t - 2.78) / 0.56)), open = between(t, 4.52, 4.94);

      const made = t >= 2.4, visible = wrong || made, next = wrong ? "ready" : cut <= 0 ? "right" : `cut${Math.round(cut * 20)}`;
      if (next !== shape) { shape = next; key.setAttribute("d", wrong ? READY_KEY : RIGHT_KEY); waste.setAttribute("width", `${Math.max(0, cut)}`); }
      key.style.opacity = visible ? (wrong ? "1" : between(t, 2.42, 2.66).toFixed(3)) : "0";
      // while it is being cut: the finished shape is black, what will be removed is grey up to the cutter
      const cutting = made && cut > 0;
      scrap.style.opacity = cutting ? key.style.opacity : "0";
      cutter.style.opacity = cutting && cut < 10.4 ? "1" : "0";
      cutter.setAttribute("transform", `translate(${cut} 0)`);
      shapes.setAttribute("transform", `translate(${shift} 0)`);
      line.style.strokeDashoffset = `${1 - between(t, 1.6, 1.98)}`;
      line.style.opacity = t > 1.58 && t < 3.4 ? `${1 - between(t, 2.85, 3.3)}` : "0";

      // with no key in it the lock comes to the centre and fills the width
      const inside = between(t, 0.5, 0.95) * (1 - between(t, 2.3, 2.6)), face = 60 * inside;
      world.forEach((g) => g.setAttribute("transform", `translate(${ox + pan * inside} ${oy}) scale(${u} ${-u})`));
      walls.forEach((r) => { const x = r.hasAttribute("data-way") ? 1 : 1.05; r.setAttribute("x", `${x - face}`); r.setAttribute("width", `${(r.hasAttribute("data-way") ? 9.35 : 60) + face}`); });
      shear.setAttribute("d", `M${1.05 - face} ${SHEAR}H61`);
      lock.forEach((g) => { g.style.opacity = (1 - lockAway).toFixed(3); g.setAttribute("transform", `translate(${(lockAway * 5).toFixed(3)} 0)`); });
      const cuts = wrong ? READY_MADE : RIGHT;
      feet.forEach((g, i) => {
        const pushed = visible && (wrong || t > 3.44) ? pinFoot(i, cuts, shift) : 0.5, foot = mix(pushed, RIGHT[i].h, lift), top = foot + pinLength(i);
        g.setAttribute("transform", `translate(0 ${foot})`);
        drivers[i].setAttribute("transform", `translate(0 ${top})`);
        drivers[i].querySelector("path")!.setAttribute("d", `M0 .9V${Math.max(1, 4.95 - top)}`);
      });
      const fits = between(t, 4.18, 4.3) + between(t, 1.75, 1.9) * (1 - between(t, 2.3, 2.5));
      shear.style.strokeWidth = `${1.25 + fits * 2.5}`;
      shear.style.opacity = `${0.35 + fits * 0.65}`;
      upper.setAttribute("transform", `translate(0 ${-open * H})`);
      over.setAttribute("transform", `translate(0 ${-open * H})`);
      lower.setAttribute("transform", `translate(0 ${open * H})`);
      labels.forEach((l, i) => (l.style.opacity = `${between(t, 0.7 + i * 0.05, 0.8 + i * 0.05) * (1 - between(t, 1.35, 1.5))}`));

      chapters.forEach((c, i) => {
        const a = (i === 0 ? 1 : between(t, i - (i === last ? 0.22 : 0.34), i - 0.06)) * (i === last ? 1 : 1 - between(t, i + 0.3, i + 0.48));
        c.style.opacity = a.toFixed(3);
        c.style.transform = `translateY(${((i > t ? 1 : -1) * (1 - a) * 24).toFixed(1)}px)`;
        c.style.visibility = a < 0.02 ? "hidden" : "visible";
      });
    };
    const loop = (now: number) => {
      raf = seen ? requestAnimationFrame(loop) : 0;
      start ||= now;
      const r = el.getBoundingClientRect(), g = clamp(-r.top / (r.height - window.innerHeight)) * last, dt = Math.min(0.1, (now - then) / 1000);
      then = now;
      t = still.matches ? Math.round(g) : t < 0 ? g : Math.abs(g - t) < 0.0005 ? g : t + (g - t) * (1 - Math.exp(-dt * 7));
      draw(now);
    };
    const tone = () => { if (page) page.dataset.light = `${t > 4.8 && (end?.getBoundingClientRect().top ?? 0) > 80}`; };

    fit();
    raf = requestAnimationFrame(loop);
    const ro = new ResizeObserver(fit), io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) raf = requestAnimationFrame(loop); });
    ro.observe(svg); io.observe(el);
    const timer = window.setInterval(tone, 120);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.clearInterval(timer); };
  }, []);

  const chamber = (x: number, a: number, b: number) => <rect key={x} x={x - 0.38} y={a} width={0.76} height={b - a} fill="#fff" />;
  return (
    <div ref={root} className="k-story">
      <div className="k-pin">
        <svg aria-hidden className="k-svg">
          <g id="k-upper">
            <rect id="k-paper-up" x="0" width="100%" fill="#fff" />
            <g data-world><g data-lock><rect data-wall x="1.05" y={SHEAR} width="60" height="2.05" fill="var(--metal)" />{PINS.map((x) => chamber(x, SHEAR, 4.95))}</g></g>
          </g>
          <g id="k-lower">
            <rect id="k-paper-low" x="0" width="100%" fill="#fff" />
            <g data-world>
              <g data-lock>
                <rect data-wall x="1.05" y="-.8" width="60" height={SHEAR + 0.8} fill="var(--metal)" />
                <rect data-wall data-way x="1" y="-.12" width="9.35" height={FULL + 0.24} fill="#fff" />
                {PINS.map((x) => chamber(x, 1.9, SHEAR + 0.01))}
              </g>
              <g id="k-shapes">
                <path id="k-key" d={READY_KEY} fill="var(--ink)" fillRule="evenodd" />
                <clipPath id="k-left"><rect id="k-waste" x="0" y="-1" width="0" height="5" /></clipPath>
                <path d={`${edgePath(RIGHT)}${edgePath([]).replace("M", "L").split("L").filter(Boolean).reverse().map((p) => `L${p}`).join("")}Z`} fill="#c9c9c4" clipPath="url(#k-left)" className="k-waste" style={{ opacity: 0 }} />
                <path id="k-line" d={edgePath(RIGHT)} pathLength={1} strokeDasharray="1" fill="none" stroke="var(--ink)" strokeWidth=".07" strokeLinejoin="round" style={{ opacity: 0 }} />
                <g id="k-cutter" style={{ opacity: 0 }}><path d="M0 -.5V3.4" stroke="var(--light)" strokeWidth=".09" /><circle cy="3.4" r=".17" fill="var(--light)" /></g>
              </g>
              <g data-lock>
                {PINS.map((x, i) => (
                  <g key={x} data-foot><path d={`M${x - 0.31} .3L${x - 0.12} 0H${x + 0.12}L${x + 0.31} .3V${pinLength(i)}H${x - 0.31}Z`} fill="var(--light)" stroke="var(--ink)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /></g>
                ))}
              </g>
            </g>
          </g>
          <g data-over>
            <g data-world><g data-lock>
              {PINS.map((x) => (
                <g key={x} data-driver><g transform={`translate(${x} 0)`}><path stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="2 4" vectorEffect="non-scaling-stroke" /><rect x="-.31" y="0" width=".62" height=".9" fill="#fff" stroke="var(--ink)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" /></g></g>
              ))}
              <path id="k-shear" d={`M1.05 ${SHEAR}H61`} stroke="var(--ink)" vectorEffect="non-scaling-stroke" />
            </g></g>
          </g>
        </svg>
        {pins.map((p) => <span key={p} aria-hidden className="k-pin-label">{p}</span>)}
        <div className="k-chapters">{children}</div>
      </div>
    </div>
  );
}
