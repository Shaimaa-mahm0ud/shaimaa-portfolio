"use client";

import { useEffect, useRef, useState } from "react";
import Robot from "./Robot";
import styles from "./PageFlip.module.css";

const WAIT = 350; // let the loader finish fading
const POP = 500; // robot appears and grabs the corner
const PULL = 1900; // the page is pulled away

type Point = [number, number];

const ease = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);

// Keeps the part of a polygon where g(point) >= 0.
function clip(points: Point[], g: (p: Point) => number): Point[] {
  const out: Point[] = [];
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    const ga = g(a);
    const gb = g(b);
    if (ga >= 0) out.push(a);
    if (ga >= 0 !== gb >= 0) {
      const k = ga / (ga - gb);
      out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
    }
  });
  return out;
}

const polygon = (points: Point[]) =>
  points.length < 3
    ? "polygon(0 0, 0 0, 0 0)"
    : `polygon(${points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(",")})`;

export default function PageFlip({ children }: { children: React.ReactNode }) {
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLDivElement>(null);
  const robot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const timers: number[] = [];
    const page = document.body;

    // s = 0: page flat. s = 1: page completely pulled off. The dragged corner starts at the
    // bottom-right and travels along the diagonal; the fold is the line halfway between the
    // original corner and the dragged one, and the folded part is mirrored across that line.
    function draw(s: number) {
      const box = root.current!;
      const w = box.clientWidth;
      const h = box.clientHeight;
      const length = Math.hypot(w, h);
      const nx = w / length;
      const ny = h / length;
      const fold = length * (1 - s);
      const dist = (p: Point) => p[0] * nx + p[1] * ny - fold;
      const rect: Point[] = [[0, 0], [w, 0], [w, h], [0, h]];
      const away = clip(rect, dist);
      const mirrored = away.map((p): Point => [p[0] - 2 * dist(p) * nx, p[1] - 2 * dist(p) * ny]);

      box.style.setProperty("--f", `${fold}px`);
      box.style.setProperty("--t", `${s * length}px`);
      box.style.setProperty("--a", `${(Math.atan2(nx, -ny) * 180) / Math.PI}deg`);
      sheet.current!.style.clipPath = polygon(clip(rect, (p) => -dist(p)));
      shade.current!.style.clipPath = polygon(away);
      back.current!.style.clipPath = polygon(mirrored);

      const hand = robot.current!;
      const corner = 1 - 2 * s;
      const x = w * corner - hand.offsetWidth * 0.83 - 4;
      const y = h * corner - hand.offsetHeight * 0.755 - 4;
      hand.style.transform = `translate(${x}px, ${y}px) rotate(-10deg)`;
    }

    function pull() {
      document.documentElement.dataset.revealed = "true";
      const start = performance.now();
      const tick = (now: number) => {
        const x = Math.min(1, (now - start) / PULL);
        draw(ease(x));
        if (x < 1) frame = requestAnimationFrame(tick);
        else {
          page.style.overflow = "";
          setDone(true);
        }
      };
      frame = requestAnimationFrame(tick);
    }

    function begin() {
      page.style.overflow = "hidden";
      timers.push(
        window.setTimeout(() => {
          draw(0);
          robot.current!.dataset.show = "true";
          timers.push(window.setTimeout(pull, POP));
        }, WAIT),
      );
    }

    window.addEventListener("loader-done", begin, { once: true });
    return () => {
      window.removeEventListener("loader-done", begin);
      timers.forEach(window.clearTimeout);
      cancelAnimationFrame(frame);
      page.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} className={styles.flip} data-loader>
      <div ref={shade} className={styles.shade} />
      <div ref={sheet} className={styles.sheet} />
      <div className={styles.flap}>
        <div ref={back} className={styles.back} />
      </div>
      <div ref={robot} className={styles.robot}>
        <div className={styles.pop}>
          <Robot mood="idle">{children}</Robot>
        </div>
      </div>
    </div>
  );
}
