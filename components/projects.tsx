"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CloudSun,
  Layers3,
  Network,
  Recycle,
  Smartphone,
} from "lucide-react";
import { useState } from "react";

import { SectionHeading } from "@/components/section-heading";

type ProjectCategory = "All" | "Web Apps" | "Mobile Apps" | "Architecture";

interface Project {
  title: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  tags: string[];
  accent: string;
  glow: string;
  icon: typeof Recycle;
  mark: typeof Smartphone;
  href: string;
}

const categories: ProjectCategory[] = [
  "All",
  "Web Apps",
  "Mobile Apps",
  "Architecture",
];

const projects: Project[] = [
  {
    title: "REKLE",
    category: "Mobile Apps",
    description:
      "An AI-powered experience for faster waste recognition, classification, and responsible sorting.",
    tags: ["AI Vision", "Mobile UX", "Sustainability"],
    accent: "from-emerald-300 to-cyan-300",
    glow: "bg-emerald-400/20",
    icon: Recycle,
    mark: Smartphone,
    href: "https://github.com/Dmardiana/rekle",
  },
  {
    title: "NusaWeather",
    category: "Web Apps",
    description:
      "Responsive weather intelligence with localized Indonesian character and a precise modern interface.",
    tags: ["Next.js", "Weather API", "Responsive"],
    accent: "from-cyan-300 to-blue-400",
    glow: "bg-cyan-400/20",
    icon: CloudSun,
    mark: Layers3,
    href: "https://github.com/Dmardiana/NusaWeather",
  },
  {
    title: "Enterprise 3-Tier Network",
    category: "Architecture",
    description:
      "A resilient core-routing simulation engineered for high availability and enterprise-scale traffic.",
    tags: ["Networking", "High Availability", "Infrastructure"],
    accent: "from-purple-300 to-fuchsia-400",
    glow: "bg-purple-400/20",
    icon: Network,
    mark: Network,
    href: "#contact",
  },
];

function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className="relative h-56 overflow-hidden border-b border-white/10 bg-[#090b0f] sm:h-64">
      <div className={`absolute left-1/2 top-1/2 size-52 -translate-x-1/2 -translate-y-1/2 rounded-full ${project.glow} blur-[80px]`} />
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute inset-x-7 top-7 flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/10" />
          <span className="size-2 rounded-full bg-white/10" />
        </div>
        <project.mark className="size-4 text-white/25" />
      </div>
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative grid size-28 place-items-center rounded-[2rem] border border-white/15 bg-white/[0.06] shadow-2xl backdrop-blur-md transition duration-500 group-hover:scale-110 group-hover:rotate-3">
          <div className={`absolute inset-0 rounded-[2rem] bg-gradient-to-br ${project.accent} opacity-10`} />
          <project.icon className="relative size-11 text-white" strokeWidth={1.4} />
        </div>
      </div>
      <div className="absolute bottom-5 left-6 font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
        Case study / {project.category}
      </div>
    </div>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const filteredProjects = projects.filter(
    (project) => activeCategory === "All" || project.category === activeCategory,
  );

  return (
    <section id="projects" className="section-shell">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="02 / Selected work"
          title="Built to solve real problems."
          description="A focused collection spanning intelligent applications, distinctive web products, and resilient technical systems."
        />
        <div className="mb-12 flex max-w-full gap-1 overflow-x-auto rounded-full border border-white/10 bg-white/[0.03] p-1 md:mb-16">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className="relative shrink-0 rounded-full px-3.5 py-2 text-xs font-medium text-zinc-400 transition hover:text-white"
            >
              {activeCategory === category && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 rounded-full bg-white/10"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative">{category}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              layout
              key={project.title}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] transition duration-500 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-2xl hover:shadow-black/30"
            >
              <ProjectVisual project={project} />
              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <span className="text-xs text-zinc-500">{project.category}</span>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight text-white">
                      {project.title}
                    </h3>
                  </div>
                  <a
                    href={project.href}
                    target={project.href.startsWith("http") ? "_blank" : undefined}
                    rel={project.href.startsWith("http") ? "noreferrer" : undefined}
                    aria-label={`View ${project.title}`}
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-400 transition group-hover:border-cyan-300/30 group-hover:bg-cyan-300/10 group-hover:text-cyan-200"
                  >
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
                <p className="mt-4 min-h-20 text-sm leading-6 text-zinc-400">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-zinc-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
