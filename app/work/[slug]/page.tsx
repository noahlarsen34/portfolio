import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }): Promise<Metadata> { const {slug}=await params; const p=getProject(slug); return p ? {title:p.shortTitle,description:p.summary}:{}; }

export default async function ProjectPage({ params }: { params: Promise<{slug:string}> }) {
  const { slug } = await params; const project = getProject(slug); if (!project) notFound();
  const current = projects.findIndex((p)=>p.slug===slug); const next = projects[(current+1)%projects.length];
  return <><Header/><main>
    <section className="container py-12 md:py-20"><Reveal><Link href="/#work" className="focus-ring inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--ink)]"><ArrowLeft size={15}/> All work</Link><div className="mt-16 grid gap-10 md:grid-cols-[1.35fr_.65fr] md:items-end"><div><p className="eyebrow text-[var(--blue)]">Case study {project.number}</p><h1 className="display mt-5 text-5xl font-semibold leading-[.96] md:text-7xl">{project.title}</h1><p className="mt-7 max-w-3xl text-xl leading-8 text-[var(--muted)]">{project.subtitle}</p></div>{project.liveUrl && (
      <div className="max-w-sm md:justify-self-end">
        <a className="focus-ring inline-flex items-center gap-2 text-sm font-bold" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
          {project.demoNote ? "View demo" : "Visit project"} <ArrowUpRight size={16}/>
        </a>
        {project.demoNote && <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{project.demoNote}</p>}
      </div>
    )}</div></Reveal></section>
    <section className="container"><Reveal><ProjectVisual slug={project.slug}/></Reveal><div className="grid divide-y divide-[var(--line)] border-b border-t border-[var(--line)] py-1 md:grid-cols-4 md:divide-x md:divide-y-0">{[["Role",project.role],["Timeline",project.timeline],["Context",project.type],["Stack",project.tags.slice(0,3).join(", ")]].map(([k,v])=><div key={k} className="py-5 md:px-6 md:first:pl-0"><p className="eyebrow text-[.6rem] text-[var(--muted)]">{k}</p><p className="mt-2 text-sm font-semibold">{v}</p></div>)}</div></section>
    <section className="container py-24 md:py-32"><Reveal><div className="grid gap-10 md:grid-cols-[.7fr_1.3fr]"><p className="eyebrow text-[var(--blue)]">Overview</p><div><h2 className="display text-4xl font-semibold leading-tight md:text-5xl">{project.summary}</h2><div className="mt-12 grid gap-10 md:grid-cols-2"><div><h3 className="text-sm font-bold">The problem</h3><div className="mt-4 space-y-4 text-sm leading-7 text-[var(--muted)]">{project.problem.map(x=><p key={x}>{x}</p>)}</div></div><div><h3 className="text-sm font-bold">My solution</h3><div className="mt-4 space-y-4 text-sm leading-7 text-[var(--muted)]">{project.solution.map(x=><p key={x}>{x}</p>)}</div></div></div></div></div></Reveal></section>
    <section className="bg-[var(--navy)] py-24 text-white md:py-32"><div className="container"><Reveal><div className="grid gap-10 md:grid-cols-[.7fr_1.3fr]"><p className="eyebrow text-[#90a0b2]">Under the hood</p><div><h2 className="display text-4xl font-semibold md:text-5xl">How I built it</h2><div className="mt-12 divide-y divide-white/10 border-t border-white/10">{project.implementation.map((x,i)=><div key={x} className="grid grid-cols-[42px_1fr] py-7"><span className="text-xs text-white/35">0{i+1}</span><p className="max-w-2xl leading-7 text-white/70">{x}</p></div>)}</div><div className="mt-10 flex flex-wrap gap-2">{project.tags.map(t=><span key={t} className="border border-white/15 px-3 py-2 text-xs text-white/65">{t}</span>)}</div></div></div></Reveal></div></section>
    <section className="container py-24 md:py-32"><Reveal><div className="grid gap-10 md:grid-cols-[.7fr_1.3fr]"><p className="eyebrow text-[var(--blue)]">Decisions</p><div><h2 className="display text-4xl font-semibold md:text-5xl">The thinking behind the work</h2><div className="mt-12 grid gap-px bg-[var(--line)] md:grid-cols-2">{project.decisions.map((d,i)=><article key={d.title} className="bg-[var(--paper)] p-8 md:p-10"><p className="eyebrow text-[var(--muted)]">Decision 0{i+1}</p><h3 className="display mt-5 text-2xl font-bold">{d.title}</h3><p className="mt-4 text-sm leading-7 text-[var(--muted)]">{d.body}</p></article>)}</div></div></div></Reveal></section>
    <section className="border-y border-[var(--line)] bg-white/35 py-24"><div className="container"><Reveal><div className="grid gap-10 md:grid-cols-[.7fr_1.3fr]"><p className="eyebrow text-[var(--blue)]">Impact</p><div><h2 className="display text-4xl font-semibold">What changed</h2><div className="mt-8 grid gap-4 sm:grid-cols-2">{project.outcomes.map(o=><p key={o} className="flex items-start gap-3 border-t border-[var(--line)] pt-4 text-sm font-medium"><Check className="mt-0.5 shrink-0 text-[var(--blue)]" size={16}/>{o}</p>)}</div></div></div></Reveal></div></section>
    <section className="container py-20"><Link href={`/work/${next.slug}`} className="focus-ring group grid gap-4 border-b border-[var(--line)] pb-8 md:grid-cols-[.7fr_1.3fr]"><p className="eyebrow text-[var(--muted)]">Next case study</p><div className="flex items-end justify-between gap-6"><h2 className="display text-3xl font-semibold md:text-5xl">{next.shortTitle}</h2><ArrowUpRight className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></div></Link></section>
  </main><Footer/></>;
}
