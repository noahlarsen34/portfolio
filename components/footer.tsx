import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return <footer id="contact" className="bg-[var(--navy)] text-white">
    <div className="container py-20 md:py-28">
      <p className="eyebrow text-[#94a0ae]">Let’s build something useful</p>
      <div className="mt-8 grid gap-12 border-b border-white/15 pb-16 md:grid-cols-[1fr_auto] md:items-end">
        <h2 className="display max-w-3xl text-5xl font-semibold leading-[.98] md:text-7xl">Have a problem worth solving?</h2>
        <a href="mailto:noahlarsen018@gmail.com" className="focus-ring group flex items-center gap-3 text-lg font-semibold">Email me <span className="grid size-11 place-items-center rounded-full bg-white text-[var(--navy)] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"><ArrowUpRight size={20}/></span></a>
      </div>
      <div className="mt-8 flex flex-col gap-6 text-sm text-[#adb5bf] md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Noah Larsen</p>
        <div className="flex gap-6"><a className="hover:text-white" href="https://www.linkedin.com/in/noahlarsen18/" target="_blank">LinkedIn</a><a className="hover:text-white" href="https://github.com/noahlarsen34" target="_blank">GitHub</a><Link className="hover:text-white" href="/#top">Back to top ↑</Link></div>
      </div>
    </div>
  </footer>;
}
