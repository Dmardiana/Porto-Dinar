import {
  Blocks,
  Box,
  Braces,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Globe2,
  Server,
  Smartphone,
  TerminalSquare,
  Workflow,
} from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/ui/reveal";

interface Skill {
  name: string;
  detail: string;
  level: number;
  icon: typeof Code2;
}

interface SkillGroup {
  title: string;
  kicker: string;
  skills: Skill[];
}

const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    kicker: "Core logic",
    skills: [
      { name: "TypeScript", detail: "Typed product systems", level: 88, icon: Braces },
      { name: "Python", detail: "AI and backend services", level: 84, icon: TerminalSquare },
      { name: "JavaScript", detail: "Modern web runtime", level: 90, icon: Code2 },
      { name: "SQL", detail: "Relational data design", level: 78, icon: Database },
    ],
  },
  {
    title: "Frontend",
    kicker: "Interface craft",
    skills: [
      { name: "Next.js", detail: "Production web platforms", level: 86, icon: Globe2 },
      { name: "React", detail: "Interactive applications", level: 89, icon: Blocks },
      { name: "Tailwind", detail: "Scalable design systems", level: 92, icon: Workflow },
      { name: "React Native", detail: "Cross-platform mobile", level: 75, icon: Smartphone },
    ],
  },
  {
    title: "Backend & Tools",
    kicker: "Systems thinking",
    skills: [
      { name: "FastAPI", detail: "High-performance APIs", level: 82, icon: Server },
      { name: "Git", detail: "Collaborative delivery", level: 88, icon: GitBranch },
      { name: "Cloud", detail: "Deployment foundations", level: 74, icon: Cloud },
      { name: "Architecture", detail: "Resilient system design", level: 80, icon: Box },
    ],
  },
];

const marqueeItems = [
  "TypeScript",
  "Next.js",
  "React",
  "Python",
  "FastAPI",
  "Tailwind CSS",
  "Git",
  "System Design",
];

export function Skills() {
  return (
    <section id="stack" className="section-shell overflow-hidden">
      <SectionHeading
        eyebrow="03 / Capabilities"
        title="A stack chosen for momentum."
        description="Tools are only useful when they disappear into the work. These are the technologies I use to move from idea to dependable product."
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {skillGroups.map((group, groupIndex) => (
          <Reveal
            key={group.title}
            delay={groupIndex * 0.08}
            className="glass-card p-6 sm:p-7"
          >
            <div className="mb-7 flex items-end justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">
                  {group.kicker}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">{group.title}</h3>
              </div>
              <span className="text-3xl font-light text-white/10">0{groupIndex + 1}</span>
            </div>
            <div className="space-y-3">
              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-black/20 p-4 transition hover:border-cyan-300/20 hover:bg-cyan-300/[0.04]"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-400 transition group-hover:border-cyan-300/20 group-hover:text-cyan-200">
                      <skill.icon className="size-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-medium text-zinc-200">{skill.name}</p>
                        <span className="font-mono text-[10px] text-zinc-600">
                          {skill.level}%
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-600 transition group-hover:text-zinc-500">
                        {skill.detail}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 h-px overflow-hidden bg-white/[0.06]">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-300 to-emerald-300 opacity-50 transition-opacity group-hover:opacity-100"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="relative mt-12 overflow-hidden border-y border-white/[0.07] py-5">
        <div className="marquee-track flex w-max items-center gap-10">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="flex items-center gap-10 text-sm font-medium uppercase tracking-[0.18em] text-zinc-600"
            >
              {item}
              <span className="size-1 rounded-full bg-cyan-300/60" />
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
