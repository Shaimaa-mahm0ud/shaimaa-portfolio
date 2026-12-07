"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Robot, { type RobotMood } from "../common/Robot";
import styles from "./LoadingScreen.module.css";

const STEPS = [
  { message: "Initializing portfolio...", progress: 18 },
  { message: "Loading projects...", progress: 44 },
  { message: "Preparing workspace...", progress: 68 },
  { message: "Almost ready...", progress: 88 },
  { message: "System ready.", progress: 100 },
];
const STEP_TIMES = [200, 850, 1500, 2150, 2800];
const FULL_EXIT_AT = 3550;
const SHORT_EXIT_AT = 900; 
const EXIT_DURATION = 600;
const SEEN_KEY = "portfolio-intro-seen";

type Phase = "running" | "leaving" | "done";

export default function LoadingScreen({ children }: { children: React.ReactNode }) {
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>("running");
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  };

  const finish = useCallback(() => {
    clearTimers();
    setStep(STEPS.length - 1);
    setPhase("leaving");
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
    }
    document.documentElement.dataset.ready = "true";
    window.dispatchEvent(new Event("loader-done"));
    timers.current.push(window.setTimeout(() => setPhase("done"), EXIT_DURATION));
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));

    if (seen || reduced) {
      at(0, () => setStep(STEPS.length - 1));
      at(SHORT_EXIT_AT, finish);
    } else {
      STEP_TIMES.forEach((ms, i) => at(ms, () => setStep(i)));
      at(FULL_EXIT_AT, finish);
    }
    return clearTimers;
  }, [finish]);

  useEffect(() => {
    if (phase !== "running") return;
    const site = document.getElementById("site");
    const root = document.documentElement;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && finish();
    site?.setAttribute("inert", "");
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      site?.removeAttribute("inert");
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [phase, finish]);

  if (phase === "done") return null;

  const { message, progress } = STEPS[step];
  const ready = step === STEPS.length - 1;
  const mood: RobotMood = step === 0 ? "off" : ready ? "happy" : step === 1 ? "idle" : "scan";

  return (
    <div className={styles.screen} data-leaving={phase === "leaving"} data-loader>
      <noscript>
        <style>{`[data-loader]{display:none!important}`}</style>
      </noscript>

      <div className={styles.stage}>
        <div className={styles.dock} data-ready={ready}>
          <span className={styles.ring} />
          <div className={styles.robotWrap}>
            <Robot mood={mood} power={Math.min(3, step)} greet>
              {children}
            </Robot>
          </div>
          <span className={styles.platform} />
        </div>

        <div className={styles.console}>
          <ol className={styles.log} aria-hidden="true">
            {STEPS.slice(0, step + 1).map((item, i) => (
              <li key={item.message} data-current={i === step}>
                <span>{i < step || ready ? "ok" : ">_"}</span>
                {item.message}
              </li>
            ))}
          </ol>
          <p className={styles.srOnly} role="status">{message}</p>
          <div
            className={styles.track}
            role="progressbar"
            aria-label="Loading portfolio"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <span style={{ transform: `scaleX(${progress / 100})` }} />
          </div>
          <div className={styles.meta}>
            <span>{progress}%</span>
            <button type="button" onClick={finish}>Skip intro</button>
          </div>
        </div>
      </div>
    </div>
  );
}
