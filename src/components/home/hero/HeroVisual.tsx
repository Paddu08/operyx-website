"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useSpring,
  useTransform,
  type MotionStyle,
} from "framer-motion";
import { Bot, Box, Check, type LucideIcon } from "lucide-react";
import { HeroParticles } from "./HeroParticles";
import { useHydrationSafeMotion } from "./useHydrationSafeMotion";

const HeroNetworkCanvas = dynamic(
  () => import("./HeroNetworkCanvas").then((m) => m.HeroNetworkCanvas),
  { ssr: false },
);

const AI_FEATURES = [
  "Custom AI & Agents",
  "Enterprise Voice AI",
  "Healthcare AI",
  "Human Review Built In",
] as const;

const DATA_FEATURES = [
  "AI & Data Engineering",
  "Workflow Automation",
  "Supply Chain AI",
  "Enterprise Integration",
] as const;

function HospitalMetaphor({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 96"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M18 88V36L44 18L70 36V88H18Z"
        fill="url(#hospFill)"
        stroke="url(#hospStroke)"
        strokeWidth="1.25"
      />
      <path d="M34 88V58H54V88" fill="rgba(255,255,255,0.55)" stroke="#67e8f9" strokeWidth="1" />
      <rect x="28" y="40" width="10" height="10" rx="1.5" fill="rgba(255,255,255,0.7)" stroke="#22d3ee" strokeWidth="0.8" />
      <rect x="50" y="40" width="10" height="10" rx="1.5" fill="rgba(255,255,255,0.7)" stroke="#22d3ee" strokeWidth="0.8" />
      <rect x="28" y="56" width="10" height="10" rx="1.5" fill="rgba(255,255,255,0.55)" stroke="#22d3ee" strokeWidth="0.8" />
      <path d="M40 28H48V36H54V44H48V50H40V44H34V36H40V28Z" fill="#06b6d4" />
      <defs>
        <linearGradient id="hospFill" x1="18" y1="18" x2="70" y2="88">
          <stop stopColor="#e0f2fe" />
          <stop offset="1" stopColor="#bae6fd" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="hospStroke" x1="18" y1="18" x2="70" y2="88">
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0.6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SupplyMetaphor({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      className={className}
      aria-hidden
    >
      {/* Ship hull */}
      <path
        d="M18 52L28 68H86L98 52H18Z"
        fill="url(#shipFill)"
        stroke="#38bdf8"
        strokeWidth="1.1"
      />
      <rect x="34" y="34" width="42" height="18" rx="2" fill="rgba(255,255,255,0.75)" stroke="#60a5fa" strokeWidth="1" />
      <rect x="40" y="28" width="10" height="6" rx="1" fill="#3b82f6" />
      <rect x="54" y="26" width="10" height="8" rx="1" fill="#06b6d4" />
      <rect x="68" y="28" width="10" height="6" rx="1" fill="#2563eb" />
      {/* Crane */}
      <path d="M90 20V52" stroke="#64748b" strokeWidth="1.5" />
      <path d="M78 20H102" stroke="#64748b" strokeWidth="1.5" />
      <path d="M96 20V30" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
      <rect x="92" y="30" width="8" height="6" rx="1" fill="#10b981" />
      {/* Truck */}
      <rect x="8" y="70" width="28" height="12" rx="2" fill="rgba(255,255,255,0.8)" stroke="#34d399" strokeWidth="1" />
      <rect x="30" y="74" width="12" height="8" rx="1.5" fill="#10b981" />
      <circle cx="14" cy="84" r="3" fill="#0f172a" stroke="#94a3b8" strokeWidth="0.8" />
      <circle cx="34" cy="84" r="3" fill="#0f172a" stroke="#94a3b8" strokeWidth="0.8" />
      <defs>
        <linearGradient id="shipFill" x1="18" y1="52" x2="98" y2="68">
          <stop stopColor="#dbeafe" />
          <stop offset="1" stopColor="#93c5fd" stopOpacity="0.9" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function FeatureCard({
  id,
  title,
  icon: Icon,
  items,
  accent,
  className,
  style,
  delay,
  ready,
}: {
  id: string;
  title: string;
  icon: LucideIcon;
  items: readonly string[];
  accent: string;
  className?: string;
  style?: MotionStyle;
  delay: number;
  ready: boolean;
}) {
  return (
    <motion.div
      key={ready ? `${id}-m` : `${id}-s`}
      className={`glass-strong absolute z-20 max-w-[168px] rounded-2xl p-3 sm:max-w-[188px] sm:p-3.5 ${className ?? ""}`}
      style={style}
      initial={ready ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
    >
      <div className="flex items-center gap-2">
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-lg ${accent}`}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
        <p className="text-[13px] font-semibold leading-tight">{title}</p>
      </div>
      <ul className="mt-2.5 space-y-1.5">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-1.5 text-[10px] leading-snug text-muted-foreground sm:text-[11px]"
          >
            <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function HeroVisual() {
  const { ready, reduce, enterKey, enterInitial } = useHydrationSafeMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [showNetwork, setShowNetwork] = useState(false);

  // The 3D layer is decorative: desktop only, and only once the page is idle.
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    if (!("requestIdleCallback" in window)) {
      const t = setTimeout(() => setShowNetwork(true), 1500);
      return () => clearTimeout(t);
    }
    const id = requestIdleCallback(() => setShowNetwork(true));
    return () => cancelIdleCallback(id);
  }, []);

  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const springX = useSpring(0, { stiffness: 60, damping: 18 });
  const springY = useSpring(0, { stiffness: 60, damping: 18 });

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reduce || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      springX.set(nx * 16);
      springY.set(ny * 12);
      setMouse({ x: nx * 16, y: ny * 12 });
    },
    [reduce, springX, springY],
  );

  const onLeave = useCallback(() => {
    springX.set(0);
    springY.set(0);
    setMouse({ x: 0, y: 0 });
  }, [springX, springY]);

  const coreX = useTransform(springX, (v) => v * 0.5);
  const coreY = useTransform(springY, (v) => v * 0.5);

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative mx-auto aspect-[5/5.2] w-full max-w-xl sm:aspect-[5/4.6] lg:aspect-[11/10] lg:max-w-none"
    >
      <div
        className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.14),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(37,99,235,0.22),transparent_68%)]"
        aria-hidden
      />

      {showNetwork && <HeroNetworkCanvas />}
      <HeroParticles />

      {/* Floor / network rails */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 440 420"
        fill="none"
        aria-hidden
      >
        <ellipse
          cx="220"
          cy="318"
          rx="150"
          ry="28"
          fill="url(#floorGlow)"
          opacity="0.55"
        />
        <motion.path
          key={enterKey("railA")}
          d="M95 250 C140 280, 170 300, 220 310"
          stroke="url(#railA)"
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={enterInitial({ pathLength: 0, opacity: 0 })}
          animate={{ pathLength: 1, opacity: 0.75 }}
          transition={{ duration: 1.15, delay: 0.25 }}
        />
        <motion.path
          key={enterKey("railB")}
          d="M345 250 C300 280, 270 300, 220 310"
          stroke="url(#railB)"
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={enterInitial({ pathLength: 0, opacity: 0 })}
          animate={{ pathLength: 1, opacity: 0.75 }}
          transition={{ duration: 1.15, delay: 0.4 }}
        />
        <motion.circle
          cx="220"
          cy="310"
          r="4"
          fill="#3b82f6"
          animate={
            ready
              ? { opacity: [0.35, 1, 0.35], scale: [1, 1.3, 1] }
              : undefined
          }
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <defs>
          <radialGradient id="floorGlow" cx="50%" cy="50%" r="50%">
            <stop stopColor="#60a5fa" stopOpacity="0.35" />
            <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="railA" x1="95" y1="250" x2="220" y2="310">
            <stop stopColor="#06b6d4" stopOpacity="0.85" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="railB" x1="345" y1="250" x2="220" y2="310">
            <stop stopColor="#10b981" stopOpacity="0.85" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0.15" />
          </linearGradient>
        </defs>
      </svg>

      {/* Healthcare metaphor */}
      <motion.div
        key={enterKey("hosp")}
        className="absolute bottom-[28%] left-[2%] z-[12] w-[72px] sm:left-[4%] sm:w-[88px] md:w-[96px]"
        style={{
          x: ready ? mouse.x * -0.25 : 0,
          y: ready ? mouse.y * -0.15 : 0,
        }}
        initial={enterInitial({ opacity: 0, y: 16 })}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.3 }}
      >
        <motion.div
          animate={ready ? { y: [0, -6, 0] } : undefined}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <HospitalMetaphor className="h-auto w-full drop-shadow-[0_12px_24px_rgba(6,182,212,0.25)]" />
        </motion.div>
      </motion.div>

      {/* Supply chain metaphor */}
      <motion.div
        key={enterKey("supply")}
        className="absolute bottom-[26%] right-[0%] z-[12] w-[100px] sm:right-[2%] sm:w-[118px] md:w-[128px]"
        style={{
          x: ready ? mouse.x * 0.28 : 0,
          y: ready ? mouse.y * 0.18 : 0,
        }}
        initial={enterInitial({ opacity: 0, y: 16 })}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.4 }}
      >
        <motion.div
          animate={ready ? { y: [0, -5, 0] } : undefined}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        >
          <SupplyMetaphor className="h-auto w-full drop-shadow-[0_12px_24px_rgba(59,130,246,0.22)]" />
        </motion.div>
      </motion.div>

      {/* Glowing AI core + pedestal */}
      <motion.div
        className="absolute left-1/2 top-[74%] z-10 sm:top-[46%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
        style={{ x: ready ? coreX : 0, y: ready ? coreY : 0 }}
      >
        <motion.div
          className="absolute -inset-10 rounded-full bg-royal/20 blur-2xl dark:bg-royal/30"
          animate={
            ready
              ? { scale: [1, 1.12, 1], opacity: [0.4, 0.7, 0.4] }
              : undefined
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -inset-4 rounded-full bg-cyan/15 blur-xl"
          animate={
            ready
              ? { scale: [1.05, 0.95, 1.05], opacity: [0.45, 0.75, 0.45] }
              : undefined
          }
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Pedestal tiers */}
        <div className="relative flex flex-col items-center">
          <motion.div
            className="relative z-10 flex h-[4.5rem] w-[4.5rem] items-center justify-center sm:h-[5.25rem] sm:w-[5.25rem]"
            animate={ready ? { y: [0, -4, 0] } : undefined}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="absolute inset-0 rotate-45 rounded-2xl border border-white/40 bg-gradient-to-br from-royal via-electric to-cyan shadow-[0_0_36px_rgba(37,99,235,0.45)] dark:border-white/20" />
            <div className="absolute inset-[7px] rotate-45 rounded-xl bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.55),rgba(37,99,235,0.35)_55%,rgba(8,47,73,0.55))] dark:bg-[radial-gradient(circle_at_30%_25%,rgba(96,165,250,0.5),rgba(10,22,40,0.85)_70%)]" />
            <span className="relative z-10 text-xl font-bold tracking-tight text-white drop-shadow-md sm:text-2xl">
              O
            </span>
          </motion.div>

          <div className="mt-3 h-2.5 w-[4.75rem] rounded-md bg-gradient-to-r from-royal/40 via-cyan/50 to-emerald/40 shadow-[0_0_20px_rgba(6,182,212,0.35)] sm:w-[5.5rem]" />
          <div className="mt-1.5 h-2 w-[6.25rem] rounded-md bg-white/70 shadow-md dark:bg-white/10 sm:w-[7.25rem]" />
          <div className="mt-1.5 h-3 w-[8rem] rounded-xl border border-white/50 bg-white/65 shadow-[0_10px_30px_rgba(37,99,235,0.12)] backdrop-blur-sm dark:border-white/10 dark:bg-white/5 sm:w-[9.5rem]" />
        </div>
      </motion.div>

      <FeatureCard
        id="card-hc"
        title="AI Solutions"
        icon={Bot}
        items={AI_FEATURES}
        accent="bg-cyan/15 text-cyan"
        className="left-0 top-[2%] sm:left-1 sm:top-[3%]"
        style={{
          x: ready ? mouse.x * -0.35 : 0,
          y: ready ? mouse.y * -0.25 : 0,
        }}
        delay={0.2}
        ready={ready}
      />

      <FeatureCard
        id="card-sc"
        title="Data & Automation"
        icon={Box}
        items={DATA_FEATURES}
        accent="bg-emerald/15 text-emerald"
        className="right-0 top-[8%] sm:right-1 sm:top-[6%]"
        style={{
          x: ready ? mouse.x * 0.4 : 0,
          y: ready ? mouse.y * 0.3 : 0,
        }}
        delay={0.32}
        ready={ready}
      />
    </div>
  );
}
