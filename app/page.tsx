import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Award, Code2, MapPin, Network } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { projects } from "@/data/projects";

const skills = [
  { name: "Build", items: "JavaScript, TypeScript, Python, React, Next.js, Node.js, Express, HTML/CSS, REST APIs" },
  { name: "Data", items: "SQL, PostgreSQL, Supabase, Pandas, Excel, Tableau, database design, data visualization" },
  { name: "Deploy", items: "AWS, Docker, Vercel, Git, GitHub, cloud infrastructure" },
  { name: "Lead", items: "Scrum, product requirements, stakeholder communication, user research, roadmaps, automation" },
];

export default function Home() {
  return <><Header/><main id="top">
    <section className="noise overflow-hidden border-b border-[var(--line)]">
      <div className="container py-10 md:py-14">
        <Reveal><div className="flex items-center justify-between text-xs text-[var(--muted)]"><span className="flex items-center gap-2"><MapPin size={14}/> Provo, Utah</span><span className="hidden md:block">Available for Summer 2027 opportunities</span></div></Reveal>
        <div className="my-12 md:my-16">
          <Reveal><p className="eyebrow text-[var(--blue)]">Technology · Business · People</p></Reveal>
          <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_270px] lg:items-start xl:grid-cols-[minmax(0,1fr)_290px]">
            <div>
              <Reveal delay={.08}><h1 className="display max-w-[880px] text-[clamp(3.15rem,5.4vw,5.1rem)] font-semibold leading-[.95]"><span className="lg:block">I build technology</span>{" "}<span className="lg:block">that solves</span>{" "}<span className="text-[var(--blue)] lg:block">business problems.</span></h1></Reveal>
              <Reveal delay={.16}><p className="mt-7 max-w-2xl text-base leading-7 text-[var(--muted)] md:text-lg md:leading-8">I’m Noah Larsen, an Information Systems student at BYU. I turn operational needs into practical software, automation, and data solutions.</p></Reveal>
              <Reveal delay={.2}><div className="mt-7 flex flex-wrap gap-3"><Link href="#work" className="button-primary focus-ring flex items-center gap-2 bg-[var(--ink)] px-5 py-3 text-sm font-semibold">View my work <ArrowDown size={15}/></Link><a href="mailto:noahlarsen018@gmail.com" className="focus-ring border border-[var(--line)] bg-white/40 px-5 py-3 text-sm font-semibold">Contact me</a></div></Reveal>
            </div>
            <Reveal delay={.14} className="order-first max-w-[210px] lg:order-none lg:max-w-none lg:justify-self-end">
              <div className="relative">
                <div className="absolute -right-3 -top-3 size-20 border-r border-t border-[var(--blue)]"/>
                <Image src="/noah-larsen-headshot.jpeg" alt="Noah Larsen wearing a navy suit" width={580} height={725} className="aspect-[4/5] w-full object-cover object-top" priority sizes="(min-width: 1280px) 290px, (min-width: 1024px) 270px, 210px"/>
                <div className="absolute bottom-0 left-0 bg-[var(--ink)] px-4 py-3 text-white"><p className="display text-sm font-bold">Noah Larsen</p><p className="mt-0.5 text-[.62rem] text-white/60">Information Systems · BYU</p></div>
              </div>
            </Reveal>
          </div>
        </div>
        <Reveal delay={.22}><div className="flex flex-col gap-5 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted)] md:flex-row md:items-center md:justify-between"><div className="flex gap-6"><a className="flex items-center gap-2 hover:text-[var(--ink)]" href="https://www.linkedin.com/in/noahlarsen18/" target="_blank"><Network size={15}/> LinkedIn</a><a className="flex items-center gap-2 hover:text-[var(--ink)]" href="https://github.com/noahlarsen34" target="_blank"><Code2 size={15}/> GitHub</a></div><p>Lead IT Developer at Latinos in Action</p></div></Reveal>
      </div>
    </section>

    <section id="work" className="container py-16 md:py-20">
      <Reveal><div className="mb-12 max-w-3xl"><h2 className="display text-4xl font-semibold leading-tight md:text-5xl">From unclear needs to working systems.</h2></div></Reveal>
      {projects.map((project,index)=><ProjectCard key={project.slug} project={project} index={index}/>)}
    </section>

    <section id="experience" className="bg-white/45 py-24 md:py-32">
      <div className="container">
        <Reveal><p className="eyebrow text-[var(--blue)]">Experience</p><div className="mt-8 grid gap-10 border-t border-[var(--line)] pt-10 md:grid-cols-[.7fr_1.3fr]"><div><h2 className="display text-3xl font-semibold">Latinos in Action</h2><p className="mt-2 text-sm text-[var(--muted)]">Lead Information Technology Development Intern<br/>Apr 2026 — Present</p></div><div><p className="display max-w-3xl text-3xl font-medium leading-snug md:text-4xl">I lead the development of technology that helps a national nonprofit operate at scale.</p><div className="mt-10 grid gap-5 text-sm leading-6 text-[var(--muted)] sm:grid-cols-2"><p>I translate executive priorities and staff feedback into product requirements, deadlines, and shipped features.</p><p>I demonstrate progress to project leadership weekly and presented the platform to more than 100 educators.</p><p>I build dashboards, reporting tools, account workflows, data exports, and administrative automation.</p><p>I also developed automated event registration and check-in systems and supported live operations.</p></div></div></div></Reveal>
      </div>
    </section>

    <section id="about" className="container py-24 md:py-32">
      <div className="grid gap-12 md:grid-cols-[.8fr_1.2fr] md:items-start">
        <Reveal><div className="relative"><div className="absolute -left-3 -top-3 size-20 border-l border-t border-[var(--blue)]"/><Image src="/noah-larsen-headshot.jpeg" alt="Noah Larsen wearing a navy suit" width={900} height={1200} className="aspect-[4/5] w-full object-cover object-top grayscale-[15%]" priority={false}/></div></Reveal>
        <Reveal delay={.08} className="md:pt-10"><p className="eyebrow text-[var(--blue)]">About me</p><h2 className="display mt-6 text-4xl font-semibold leading-tight md:text-6xl">I’m curious about how organizations really work.</h2><div className="mt-8 max-w-2xl space-y-5 text-base leading-8 text-[var(--muted)]"><p>I enjoy getting close to a problem: understanding the people involved, finding where a process breaks down, and deciding what technology can genuinely improve.</p><p>That curiosity led me to Information Systems at BYU’s Marriott School of Business, where I combine software development with product thinking, data, and business strategy.</p><p>I’m at my best when I can collaborate with people, make an ambiguous problem concrete, and stay involved through implementation—not just hand off a recommendation.</p></div><div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-[var(--line)] pt-6 text-sm"><span><strong>BYU</strong><br/><span className="text-[var(--muted)]">Information Systems</span></span><span><strong>3.72 GPA</strong><br/><span className="text-[var(--muted)]">Graduating Apr 2028</span></span><span><strong>AWS Certified</strong><br/><span className="text-[var(--muted)]">Cloud Practitioner</span></span></div></Reveal>
      </div>
    </section>

    <section className="border-y border-[var(--line)] bg-white/30 py-24 md:py-32">
      <div className="container"><Reveal><div className="grid gap-6 md:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow text-[var(--blue)]">Capabilities</p><h2 className="display mt-4 text-4xl font-semibold">Technical enough to build.<br/>Business-minded enough to choose what matters.</h2></div><div className="divide-y divide-[var(--line)] border-t border-[var(--line)]">{skills.map((skill)=><div key={skill.name} className="grid gap-3 py-6 sm:grid-cols-[120px_1fr]"><h3 className="display text-xl font-bold">{skill.name}</h3><p className="text-sm leading-6 text-[var(--muted)]">{skill.items}</p></div>)}</div></div></Reveal></div>
    </section>

    <section className="container py-24 md:py-32"><Reveal><div className="grid gap-12 md:grid-cols-[.7fr_1.3fr]"><div><div className="flex items-center gap-3 text-[var(--blue)]"><p className="text-base font-bold uppercase tracking-[.14em]">Education</p><Award size={28} strokeWidth={1.8}/></div></div><div><h2 className="display text-4xl font-semibold">Brigham Young University</h2><p className="mt-3 text-lg">Marriott School of Business</p><p className="mt-6 text-[var(--muted)]">B.S. Information Systems · Software Development Emphasis<br/>Expected April 2028 · GPA 3.72</p><p className="mt-8 border-t border-[var(--line)] pt-6 text-sm leading-7 text-[var(--muted)]">Relevant coursework: Business Programming, Database Systems, Database Structures & Security, Python, Project Management & Systems Design, and IT Infrastructure.</p><div className="mt-8"><a href="/Noah_Larsen_Technology_Consulting_Resume.pdf" download className="focus-ring group inline-flex items-center gap-2 font-semibold">Download my resume <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></a></div></div></div></Reveal></section>
  </main><Footer/></>;
}
