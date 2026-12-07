"use client";

import { useEffect, useRef ,useState } from "react";
import Robot from "./Robot";
import styles from "./BackgroundRobot.module.css";

const FIRST_VISIT_MS = 7000;
const MIN_GAP_MS = 22000;
const MAX_GAP_MS = 38000;
const PAUSE_START_MS = 3780;
const PAUSE_END_MS = 5220;


export default function BackgroundRobot({ children }: { children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [visiting, setVisiting] = useState(false)

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let running: Animation[] = [];

    const schedule = (ms: number) => {
      timer = window.setTimeout(walk, ms);
    };

    const stop = () => {
      running.forEach((animation) => animation.cancel());
      running = [];
      setVisiting(false);
    };

    function walk() {
      const el = track.current;
      const inner = body.current;
      const nextGap = MIN_GAP_MS + Math.random() * (MAX_GAP_MS - MIN_GAP_MS);
      const busy = document.hidden || !document.documentElement.dataset.ready || document.querySelector("dialog[open]");
      if (!el || !inner || motion.matches || busy) {
        schedule(busy ? 5000 : nextGap);
        return;
      }

      const fromLeft = Math.random() < 0.5;
      const hop = Math.random() < 0.4;
      const width = el.offsetWidth;
      const distance = Math.min(window.innerWidth * 0.34, 380);
      const outside = fromLeft ? -width : window.innerWidth;
      const inside = fromLeft ? distance : window.innerWidth - distance - width;
      const duration = 9000;

      const travel = el.animate(
        [
          { transform: `translateX(${outside}px)`, visibility: "visible", offset: 0 },
          { transform: `translateX(${inside}px)`, offset: 0.42 },
          { transform: `translateX(${inside}px)`, offset: 0.58 },
          { transform: `translateX(${outside}px)`, visibility: "visible", offset: 1 },
        ],
        { duration, easing: "linear" },
      );
      const frames = hop
       ? [{ transform: "translateY(0)" }, { transform: "translateY(-16px)" }, { transform: "translateY(0)" }]
        : [{ transform: "rotate(-5deg)" }, { transform: "rotate(5deg)" }, { transform: "rotate(-5deg)" }];
      const stepMs = hop ? 620 : 700;
      const gait = [0, PAUSE_END_MS].map((delay) =>
       inner.animate(frames, {
          delay,
          duration: stepMs,
          iterations: Math.floor(PAUSE_START_MS / stepMs),
         easing: "ease-in-out",
        }),
      );
      running = [travel, ...gait];
      setVisiting(true);
      travel.onfinish = () => {
        stop();
        schedule(nextGap);
      };
    }

    const footer = document.querySelector("footer");
    const observer = new IntersectionObserver(([entry]) => {
      track.current?.toggleAttribute("data-muted", entry.isIntersecting);
    });
    if (footer) observer.observe(footer);

    const onPreference = () => motion.matches && stop();
    motion.addEventListener("change", onPreference);
    schedule(FIRST_VISIT_MS);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      motion.removeEventListener("change", onPreference);
      stop();
    };
  }, []);

  return (
    <div ref={track} className={styles.track} data-background-robot aria-hidden="true">
      {visiting && <p className={styles.bubble}>Ready when you are!</p>}
      <div ref={body} className={styles.body}>
        <Robot mood="idle" greet={visiting}>{children}</Robot> 
      </div>
    </div>
  );
}
