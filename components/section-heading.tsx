import { Reveal } from "@/components/ui/reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 max-w-3xl md:mb-16">
      <div className="mb-4 flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.22em] text-cyan-300">
        <span className="h-px w-8 bg-cyan-300/70" />
        {eyebrow}
      </div>
      <h2 className="text-balance text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-zinc-400 md:text-lg">
        {description}
      </p>
    </Reveal>
  );
}
