import {
  Binary,
  BookOpen,
  BrainCircuit,
  Braces,
  GraduationCap,
  Network,
  Radio,
} from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/ui/reveal";

const foundations = [
  { label: "Data Structures", icon: Braces },
  { label: "Graph Theory", icon: Network },
  { label: "Computer Architecture", icon: Binary },
];

export function About() {
  return (
    <section id="about" className="section-shell">
      <SectionHeading
        eyebrow="01 / About"
        title="Engineering with intention, not just implementation."
        description="I translate complex problems into systems that feel simple, reliable, and genuinely useful."
      />

      <div className="grid auto-rows-[minmax(180px,auto)] gap-4 lg:grid-cols-12">
        <Reveal className="glass-card group relative overflow-hidden p-7 sm:p-9 lg:col-span-7 lg:row-span-2">
          <div className="absolute -right-20 -top-20 size-64 rounded-full bg-purple-500/10 blur-3xl transition group-hover:bg-purple-500/15" />
          <div className="relative flex h-full flex-col justify-between gap-12">
            <div>
              <span className="mb-8 grid size-12 place-items-center rounded-2xl border border-purple-300/20 bg-purple-300/10 text-purple-200">
                <BrainCircuit className="size-5" />
              </span>
              <h3 className="max-w-lg text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Software should be elegant beneath the interface.
              </h3>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
                I care deeply about clean code, composable systems, and the architectural
                decisions that let software evolve. My work bridges disciplined engineering
                with a sharp eye for product experience, turning ambiguity into maintainable,
                high-impact solutions.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Clean architecture", "Product thinking", "Continuous learning"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-400"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>
        </Reveal>

        <Reveal
          delay={0.08}
          className="glass-card group relative overflow-hidden p-7 lg:col-span-5"
        >
          <div className="flex items-start justify-between">
            <span className="grid size-11 place-items-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
              <GraduationCap className="size-5" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
              Education
            </span>
          </div>
          <p className="mt-8 text-sm text-zinc-500">Bachelor of Science</p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            Informatics Engineering
          </h3>
          <p className="mt-2 text-sm text-zinc-400">Teknik Informatika</p>
          <div className="mt-6 h-px bg-gradient-to-r from-cyan-300/40 to-transparent" />
        </Reveal>

        <Reveal
          delay={0.14}
          className="glass-card group relative overflow-hidden p-7 lg:col-span-3"
        >
          <BookOpen className="size-5 text-emerald-300" />
          <h3 className="mt-5 text-lg font-semibold text-white">CS Foundations</h3>
          <div className="mt-5 space-y-3">
            {foundations.map((item) => (
              <div key={item.label} className="flex items-center gap-3 text-xs text-zinc-400">
                <item.icon className="size-3.5 text-emerald-300/80" />
                {item.label}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal
          delay={0.2}
          className="glass-card group relative overflow-hidden p-7 lg:col-span-2"
        >
          <div className="flex h-full flex-col justify-between gap-7">
            <Radio className="size-5 text-cyan-300" />
            <div>
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/5 px-2.5 py-1 text-[10px] uppercase tracking-wider text-emerald-200">
                <span className="size-1.5 animate-pulse rounded-full bg-emerald-300" />
                Current focus
              </span>
              <p className="text-sm font-medium leading-6 text-white">
                Building AI-driven applications
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
