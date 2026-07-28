"use client";

import { cn } from "@/lib/utils";

export function AnimatedGradient({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <div className="ambient-blob absolute -left-24 top-10 h-72 w-72 rounded-full bg-royal/30 blur-3xl" />
      <div className="ambient-blob ambient-blob-delay absolute -right-16 top-32 h-80 w-80 rounded-full bg-emerald/20 blur-3xl" />
      <div className="ambient-blob absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-cyan/20 blur-3xl [animation-delay:-8s]" />
    </div>
  );
}
