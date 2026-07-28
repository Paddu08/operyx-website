"use client";

import { motion } from "framer-motion";
import { useHydrationSafeMotion } from "./useHydrationSafeMotion";

const PARTICLES = [
  { x: "8%", y: "18%", size: 3, delay: 0, duration: 7 },
  { x: "22%", y: "72%", size: 2, delay: 1.2, duration: 8.5 },
  { x: "48%", y: "12%", size: 2.5, delay: 0.4, duration: 6.5 },
  { x: "68%", y: "38%", size: 2, delay: 2, duration: 9 },
  { x: "82%", y: "68%", size: 3, delay: 0.8, duration: 7.5 },
  { x: "35%", y: "48%", size: 2, delay: 1.6, duration: 8 },
  { x: "58%", y: "82%", size: 2.5, delay: 0.2, duration: 6.8 },
  { x: "12%", y: "42%", size: 2, delay: 2.4, duration: 9.2 },
  { x: "90%", y: "22%", size: 2, delay: 1, duration: 7.2 },
  { x: "74%", y: "14%", size: 2.5, delay: 1.8, duration: 8.2 },
  { x: "40%", y: "30%", size: 1.5, delay: 0.6, duration: 7.8 },
  { x: "55%", y: "58%", size: 2, delay: 1.4, duration: 8.4 },
  { x: "18%", y: "55%", size: 1.5, delay: 2.1, duration: 9.5 },
  { x: "78%", y: "48%", size: 2, delay: 0.9, duration: 6.9 },
];

export function HeroParticles() {
  const { ready } = useHydrationSafeMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-electric/40 dark:bg-electric/55"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            boxShadow: "0 0 10px rgba(59, 130, 246, 0.4)",
          }}
          animate={
            ready
              ? {
                  y: [0, -14, 0, 10, 0],
                  opacity: [0.25, 0.7, 0.4, 0.65, 0.25],
                }
              : undefined
          }
          transition={
            ready
              ? {
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
              : undefined
          }
        />
      ))}
    </div>
  );
}
