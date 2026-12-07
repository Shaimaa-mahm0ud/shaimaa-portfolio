"use client";

import { useEffect, useState } from "react";
import styles from "./Robot.module.css";

export type RobotMood = "off" | "idle" | "scan" | "happy";

type RobotProps = {
  mood?: RobotMood;
  power?: number;
  className?: string;
  greet?:boolean;
  children: React.ReactNode;
};

export default function Robot({ mood, power = 3, className = "", greet = false ,children }: RobotProps) {
  const [ambient, setAmbient] = useState<RobotMood>("idle");

  useEffect(() => {
    if (mood || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sequence: RobotMood[] = ["scan", "idle", "happy", "idle"];
    let step = 0;
    let reset: number | undefined;
    const interval = window.setInterval(() => {
      const next = sequence[step++ % sequence.length];
      setAmbient(next);
      if (next !== "idle") reset = window.setTimeout(() => setAmbient("idle"), 1800);
    }, 5200);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(reset);
    };
  }, [mood]);

  return (
    <div
      className={`${styles.robot} ${className}`}
      data-mood={mood ?? ambient}
      data-power={power}
      data-greet={greet || undefined}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}
