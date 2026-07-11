import { CodeXml, GraduationCap, Rocket, Users } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/ui/reveal";

interface Milestone {
  period: string;
  title: string;
  description: string;
  icon: typeof GraduationCap;
}

const milestones: Milestone[] = [
  {
    period: "Foundation",
    title: "Informatics Engineering",
    description:
      "Built rigorous foundations in algorithms, data structures, computer systems, and software design.",
    icon: GraduationCap,
  },
  {
    period: "Product",
    title: "NusaWeather launched",
    description:
      "Shaped a responsive Indonesian weather product around clarity, local identity, and useful live data.",
    icon: Rocket,
  },
  {
    period: "Intelligence",
    title: "REKLE in development",
    description:
      "Connected AI classification with a practical mobile workflow for more responsible waste management.",
    icon: CodeXml,
  },
  {
    period: "Community",
    title: "Learning in public",
    description:
      "Sharing ideas, contributing to technical communities, and growing through events such as DevFest.",
    icon: Users,
  },
];

export function Timeline() {
  return (
    <section id="journey" className="section-shell">
      <SectionHeading
        eyebrow="04 / Journey"
        title="Progress, measured in problems solved."
        description="A path shaped by academic depth, practical experimentation, and a commitment to building things that matter."
      />

      <div className="relative mx-auto max-w-4xl">
        <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-cyan-300/60 via-purple-400/40 to-transparent md:left-1/2" />
        {milestones.map((milestone, index) => (
          <Reveal
            key={milestone.title}
            delay={index * 0.07}
            className={`relative mb-8 grid gap-8 pl-16 md:grid-cols-2 md:pl-0 ${
              index % 2 === 0 ? "" : "md:[&>div:first-child]:order-2"
            }`}
          >
            <div className={index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300">
                {milestone.period}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-white">{milestone.title}</h3>
            </div>
            <div className={index % 2 === 0 ? "md:pl-12" : "md:pr-12 md:text-right"}>
              <p className="text-sm leading-7 text-zinc-400">{milestone.description}</p>
            </div>
            <div className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-cyan-300/30 bg-zinc-950 text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.12)] md:left-1/2 md:-translate-x-1/2">
              <milestone.icon className="size-4" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
