"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BriefcaseBusiness, Code2, Menu, X } from "lucide-react";
import { useState } from "react";

import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const direction = useScrollDirection();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: direction === "down" ? -110 : 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-zinc-950/70 px-4 py-3 shadow-2xl shadow-black/30 backdrop-blur-xl sm:px-5"
      >
        <a
          href="#home"
          aria-label="Go to home"
          className="group flex items-center gap-3 font-semibold tracking-tight text-white"
        >
          <span className="grid size-9 place-items-center rounded-xl border border-cyan-300/25 bg-cyan-300/10 font-mono text-sm text-cyan-300 transition-transform group-hover:rotate-6">
            DM
          </span>
          <span className="hidden sm:inline">Dinar Mardiana</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <a
            href="https://github.com/Dmardiana"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="grid size-9 place-items-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white"
          >
            <Code2 className="size-4" />
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="grid size-9 place-items-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white"
          >
            <BriefcaseBusiness className="size-4" />
          </a>
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-9 place-items-center rounded-full text-zinc-300 transition hover:bg-white/10 lg:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            className={cn(
              "mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-white/10",
              "bg-zinc-950/95 p-2 shadow-2xl backdrop-blur-xl lg:hidden",
            )}
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
