"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import { type MouseEvent, useEffect, useState } from "react";

const roles = ["Informatics Engineer", "Software Developer", "Problem Solver"];

function MagneticDownload() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 16 });
  const springY = useSpring(y, { stiffness: 180, damping: 16 });

  const handleMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.18);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.18);
  };

  return (
    <motion.a
      href="/dinar-mardiana-cv.html"
      download
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x: springX, y: springY }}
      className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-200"
    >
      <Download className="size-4 transition-transform group-hover:-translate-y-0.5" />
      Download CV
    </motion.a>
  );
}

function Terminal() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30, rotateY: -8 }}
      animate={{ opacity: 1, x: 0, rotateY: 0 }}
      transition={{ delay: 0.35, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-xl [perspective:1200px]"
    >
      <div className="absolute -inset-10 -z-10 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#090b10]/90 shadow-2xl shadow-black/60 backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex gap-2">
            <span className="size-2.5 rounded-full bg-rose-400/80" />
            <span className="size-2.5 rounded-full bg-amber-300/80" />
            <span className="size-2.5 rounded-full bg-emerald-300/80" />
          </div>
          <span className="font-mono text-[11px] text-zinc-500">profile.ts — zsh</span>
          <span className="w-12" />
        </div>
        <div className="min-h-[330px] p-5 font-mono text-[13px] leading-7 sm:p-7 sm:text-sm">
          <p className="mb-4 text-zinc-500">
            <span className="text-emerald-300">➜</span>{" "}
            <span className="text-cyan-200">~/portfolio</span> node profile.ts
          </p>
          <p className="text-purple-300">const <span className="text-cyan-200">developer</span> = {"{"}</p>
          <p className="pl-5 text-zinc-500">name: <span className="text-emerald-200">&quot;Dinar Mardiana&quot;</span>,</p>
          <p className="pl-5 text-zinc-500">role: <span className="text-emerald-200">&quot;Software Developer&quot;</span>,</p>
          <p className="pl-5 text-zinc-500">
            focus: [
            <span className="text-emerald-200">&quot;AI&quot;</span>,{" "}
            <span className="text-emerald-200">&quot;Web&quot;</span>,{" "}
            <span className="text-emerald-200">&quot;Architecture&quot;</span>],
          </p>
          <p className="pl-5 text-zinc-500">available: <span className="text-amber-200">true</span>,</p>
          <p className="pl-5 text-zinc-500">location: <span className="text-emerald-200">&quot;Indonesia&quot;</span>,</p>
          <p className="text-purple-300">{"}"};</p>
          <p className="mt-5 text-zinc-500">
            <span className="text-purple-300">await</span>{" "}
            developer.<span className="text-cyan-200">buildSomethingMeaningful</span>();
          </p>
          <p className="mt-4 flex items-center gap-2 text-emerald-300">
            <span>✓ Ready to create impact</span>
            <span className="inline-block h-4 w-2 animate-pulse bg-cyan-300" />
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setRoleIndex((index) => (index + 1) % roles.length),
      2600,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:px-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none absolute left-[8%] top-[20%] size-72 rounded-full bg-purple-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute right-[8%] top-[25%] size-80 rounded-full bg-cyan-400/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/5 px-3 py-1.5 text-xs font-medium text-emerald-200">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-300" />
            </span>
            Open to ambitious collaborations
          </div>

          <p className="mb-4 font-mono text-sm text-zinc-500">Hello, world. I&apos;m</p>
          <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[0.95] tracking-[-0.065em] text-white sm:text-6xl md:text-7xl xl:text-[5.5rem]">
            Dinar{" "}
            <span className="text-gradient">Mardiana.</span>
          </h1>
          <div className="mt-6 h-10 overflow-hidden sm:h-12">
            <motion.p
              key={roles[roleIndex]}
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -24 }}
              className="text-xl font-medium tracking-tight text-zinc-300 sm:text-2xl md:text-3xl"
            >
              {roles[roleIndex]}
              <span className="text-cyan-300">_</span>
            </motion.p>
          </div>
          <p className="mt-6 max-w-xl text-pretty text-base leading-8 text-zinc-400 sm:text-lg">
            Informatics Engineering student crafting robust, human-centered software
            where thoughtful architecture meets expressive digital experiences.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticDownload />
            <a
              href="#projects"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 text-sm font-medium text-white backdrop-blur transition hover:border-cyan-300/30 hover:bg-cyan-300/10"
            >
              Explore work
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs text-zinc-500">
            <span className="flex items-center gap-2">
              <MapPin className="size-3.5 text-cyan-300" />
              Indonesia · UTC+7
            </span>
            <span>Available for remote work</span>
          </div>
        </motion.div>

        <Terminal />
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-zinc-600 transition hover:text-cyan-300 md:flex"
      >
        Scroll
        <ArrowDown className="size-4 animate-bounce" />
      </a>
    </section>
  );
}
