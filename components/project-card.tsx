import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./project-visual";
import { Reveal } from "./reveal";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return <Reveal delay={index * .05}><article className={`grid gap-7 py-10 md:grid-cols-[.75fr_1.25fr] md:gap-14 md:py-16 ${index === 0 ? "" : "border-t border-[var(--line)]"}`}>
    <div className="flex flex-col justify-between gap-8"><div><p className="eyebrow text-[var(--muted)]">{project.number} · {project.type}</p><h3 className="display mt-5 text-3xl font-semibold leading-tight md:text-4xl">{project.shortTitle}</h3><p className="mt-4 max-w-md text-[.95rem] leading-7 text-[var(--muted)]">{project.summary}</p></div><Link className="focus-ring group flex w-fit items-center gap-2 text-sm font-bold" href={`/work/${project.slug}`}>Read case study <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></Link></div>
    <Link href={`/work/${project.slug}`} className="focus-ring block transition-transform duration-500 hover:-translate-y-1"><ProjectVisual slug={project.slug}/></Link>
    {project.metrics && <div className="grid gap-px bg-[var(--line)] md:col-span-2 md:grid-cols-[.7fr_repeat(3,1fr)]">
      <div className="bg-[var(--paper)] p-5 md:p-6"><p className="eyebrow text-[var(--blue)]">LIA platform impact</p></div>
      {project.metrics.map((metric)=><div key={metric.label} className="bg-[var(--paper)] p-5 md:p-6"><p className="metric-num text-2xl font-semibold md:text-3xl">{metric.value}</p><p className="mt-2 text-xs leading-5 text-[var(--muted)]">{metric.label}</p></div>)}
    </div>}
  </article></Reveal>;
}
