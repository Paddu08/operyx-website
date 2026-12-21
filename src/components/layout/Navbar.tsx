"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--glass-border)] bg-[var(--glass)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-16 xl:px-20">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient text-sm font-bold text-white">
            O
          </span>
          <span className="text-lg">{siteConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {navLinks.map((item) =>
            item.children ? (
              <div key={item.label} className="relative group">
                <button
                  className="inline-flex items-center gap-0.5 rounded-md px-1.5 py-1 text-sm font-semibold text-foreground transition hover:text-primary"
                  aria-haspopup="true"
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                </button>
                <div className="invisible absolute left-0 top-full min-w-[220px] translate-y-1 rounded-xl border border-[var(--glass-border)] bg-[var(--card-solid)] p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-[var(--glass)] hover:text-foreground"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-1.5 py-1 text-sm font-semibold text-foreground transition hover:text-primary"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <ThemeToggle />
          <Button asChild>
            <Link href="/contact">Discuss Your AI Project</Link>
          </Button>
        </div>

        <div className="flex items-center gap-1 xl:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "border-t border-[var(--glass-border)] bg-[var(--card-solid)] xl:hidden",
          open ? "block" : "hidden",
        )}
      >
        <div className="max-h-[calc(100dvh-4rem)] space-y-1 overflow-y-auto px-4 py-4">
          {navLinks.map((item) =>
            item.children ? (
              <div key={item.label}>
                <button
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm"
                  aria-expanded={openGroup === item.label}
                  onClick={() => setOpenGroup((v) => (v === item.label ? null : item.label))}
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition",
                      openGroup === item.label && "rotate-180",
                    )}
                  />
                </button>
                {openGroup === item.label &&
                  item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block rounded-lg px-6 py-2 text-sm text-muted-foreground"
                      onClick={() => setOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-2 text-sm"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ),
          )}
          <Button asChild className="mt-2 w-full">
            <Link href="/contact" onClick={() => setOpen(false)}>
              Discuss Your AI Project
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
