"use client";

import Link from "next/link";
import { useEffect } from "react";
import { motion, useAnimationControls } from "framer-motion";
import {
  ArrowRight,
  Braces,
  Car,
  ChevronDown,
  Factory,
  Globe2,
  HeartPulse,
  Landmark,
  Lock,
  Pill,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MetricCounter } from "@/components/primitives/MetricCounter";
import { siteConfig } from "@/lib/site";
import { HeroVisual } from "./hero/HeroVisual";
import { useHydrationSafeMotion } from "./hero/useHydrationSafeMotion";

const KPIS = [
  {
    label: "Platform Availability",
    value: 99.9,
    suffix: "%",
    decimals: 1,
    icon: ShieldCheck,
    tone: "bg-royal/10 text-royal",
  },
  {
    label: "HITL-ready Workflows",
    value: 100,
    suffix: "%",
    decimals: 1,
    icon: Braces,
    tone: "bg-cyan/10 text-cyan",
  },
  {
    label: "Global Delivery Hubs",
    value: 5,
    suffix: "+",
    decimals: 0,
    icon: Globe2,
    tone: "bg-emerald/10 text-emerald",
  },
  {
    label: "Built for compliance",
    valueLabel: "Enterprise Security",
    icon: Lock,
    tone: "bg-electric/10 text-electric",
  },
] as const;

const INDUSTRIES = [
  { name: "Healthcare", icon: HeartPulse },
  { name: "Manufacturing", icon: Factory },
  { name: "Retail", icon: ShoppingBag },
  { name: "Logistics", icon: Truck },
  { name: "Pharmaceuticals", icon: Pill },
  { name: "Automotive", icon: Car },
  { name: "E-commerce", icon: ShoppingCart },
  { name: "Financial Services", icon: Landmark },
] as const;

export function HomeHero() {
  const { ready, enterKey, enterInitial } = useHydrationSafeMotion();
  // Key-remounting this wrapper would reset HeroVisual's mount gate; drive entrance imperatively instead.
  const visualControls = useAnimationControls();

  useEffect(() => {
    if (!ready) return;
    visualControls.set({ opacity: 0, x: 18 });
    void visualControls.start({
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
    });
  }, [ready, visualControls]);

  return (
    <section className="relative flex min-h-[92vh] flex-col overflow-hidden hero-glow lg:min-h-[100vh]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <motion.div
          className="absolute -left-24 top-[6%] h-[24rem] w-[24rem] rounded-full bg-royal/20 blur-3xl dark:bg-royal/28"
          animate={
            ready
              ? { x: [0, 32, 0], y: [0, 16, 0], opacity: [0.4, 0.62, 0.4] }
              : undefined
          }
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-16 top-[12%] h-[28rem] w-[28rem] rounded-full bg-cyan/14 blur-3xl dark:bg-emerald/18"
          animate={
            ready
              ? { x: [0, -24, 0], y: [0, 22, 0], opacity: [0.32, 0.52, 0.32] }
              : undefined
          }
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute bottom-[10%] left-[30%] h-[20rem] w-[20rem] rounded-full bg-emerald/12 blur-3xl dark:bg-cyan/14"
          animate={
            ready
              ? { scale: [1, 1.1, 1], opacity: [0.28, 0.45, 0.28] }
              : undefined
          }
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-14 pt-11 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8 lg:pb-20 lg:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-7 xl:gap-10">
          <div className="relative z-10 max-w-xl lg:max-w-none">
            <motion.p
              key={enterKey("trust")}
              className="mb-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground sm:text-xs"
              initial={enterInitial({ opacity: 0, y: 10 })}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald shadow-[0_0_8px_rgba(16,185,129,0.7)]"
                aria-hidden
              />
              {siteConfig.trust.dpiit}
            </motion.p>

            <motion.h1
              key={enterKey("title")}
              className="font-[family-name:var(--font-instrument)] text-[2.45rem] font-normal leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-[3.25rem] lg:text-[3.55rem]"
              initial={enterInitial({ opacity: 0, y: 14 })}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
            >
              <span className="block overflow-visible pb-0.5 pr-1 text-[1.08em] italic leading-[1.15] text-gradient">
                Operyx AI
              </span>
              <span className="mt-2.5 block text-[0.78em] leading-snug text-foreground sm:mt-3">
                Enterprise intelligence
              </span>
              <span className="mt-1 block text-[0.78em] italic leading-snug text-gradient">
                for healthcare &amp; supply chain
              </span>
            </motion.h1>

            <motion.p
              key={enterKey("lede")}
              className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg"
              initial={enterInitial({ opacity: 0, y: 12 })}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
            >
              Production-grade agents, secure retrieval, and observable
              platforms—built for regulated workflows and complex global
              networks.
            </motion.p>

            <motion.div
              key={enterKey("cta")}
              className="mt-7 flex flex-wrap gap-3"
              initial={enterInitial({ opacity: 0, y: 12 })}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
            >
              <Button asChild size="lg">
                <Link href="/request-demo">
                  Request Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/platform">
                  Explore Platform
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>

          <motion.div
            className="relative z-0 w-full lg:pl-1"
            initial={false}
            animate={visualControls}
          >
            <HeroVisual />
          </motion.div>
        </div>

        {/* Premium glass KPI strip */}
        <motion.div
          key={enterKey("kpi")}
          className="glass-strong mt-8 grid gap-4 rounded-2xl px-4 py-4 sm:mt-9 sm:grid-cols-2 sm:gap-2 sm:px-5 sm:py-4 lg:mt-10 lg:grid-cols-4 lg:rounded-3xl lg:px-6"
          initial={enterInitial({ opacity: 0, y: 18 })}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {KPIS.map((m, i) => (
            <div
              key={m.label}
              className={`flex items-center gap-3 px-1 py-1 sm:px-2 ${
                i < KPIS.length - 1
                  ? "lg:border-r lg:border-[var(--glass-border)]"
                  : ""
              }`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${m.tone}`}
              >
                <m.icon className="h-4.5 w-4.5 h-[18px] w-[18px]" aria-hidden />
              </span>
              <div className="min-w-0">
                {"value" in m ? (
                  <div className="text-xl font-semibold leading-none tracking-tight text-foreground sm:text-2xl">
                    <MetricCounter
                      value={m.value}
                      suffix={m.suffix}
                      decimals={m.decimals}
                    />
                  </div>
                ) : (
                  <div className="text-base font-semibold leading-snug tracking-tight text-foreground sm:text-lg">
                    {m.valueLabel}
                  </div>
                )}
                <div className="mt-1 text-[11px] leading-snug text-muted-foreground sm:text-xs">
                  {m.label}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Industry trust strip — labels/icons only */}
        <motion.div
          key={enterKey("industries")}
          className="mt-8 sm:mt-9"
          initial={enterInitial({ opacity: 0, y: 14 })}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.38 }}
        >
          <p className="text-center text-[10px] font-medium uppercase tracking-[0.22em] text-royal sm:text-[11px]">
            Trusted by organizations across industries
          </p>
          <ul className="mt-4 flex flex-wrap items-start justify-center gap-x-5 gap-y-3.5 sm:gap-x-7 md:gap-x-8">
            {INDUSTRIES.map((ind) => (
              <li
                key={ind.name}
                className="flex w-[4.5rem] flex-col items-center gap-2 text-center sm:w-[5.25rem]"
              >
                <span className="flex h-9 w-9 items-center justify-center text-muted-foreground/80">
                  <ind.icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
                </span>
                <span className="text-[10px] leading-tight text-muted-foreground sm:text-[11px]">
                  {ind.name}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.a
        key={enterKey("scroll")}
        href="#solutions"
        className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground sm:bottom-5 sm:text-[11px]"
        initial={enterInitial({ opacity: 0 })}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.5 }}
        aria-label="Scroll to explore"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass)] backdrop-blur-md">
          <motion.span
            animate={ready ? { y: [0, 3, 0] } : undefined}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </motion.span>
        </span>
        <span>Scroll to explore</span>
      </motion.a>
    </section>
  );
}
