"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [{ href: "/#work", label: "Work" }, { href: "/#experience", label: "Experience" }, { href: "/#about", label: "About" }, { href: "/#contact", label: "Contact" }];

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color:rgba(244,242,236,.88)] backdrop-blur-xl">
    <div className="container flex h-[72px] items-center justify-between">
      <Link href="/" className="focus-ring display text-[1.05rem] font-extrabold">NL<span className="text-[var(--blue)]">.</span></Link>
      <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
        {links.map((link) => <Link key={link.href} href={link.href} className="focus-ring text-sm text-[var(--muted)] transition-colors hover:text-[var(--ink)]">{link.label}</Link>)}
        <a href="/Noah_Larsen_Technology_Consulting_Resume.pdf" download className="focus-ring flex items-center gap-2 border-l border-[var(--line)] pl-8 text-sm font-semibold">Resume <ArrowUpRight size={15} /></a>
      </nav>
      <button className="focus-ring md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
    </div>
    {open && <nav className="container grid gap-5 border-t border-[var(--line)] py-6 md:hidden" aria-label="Mobile navigation">
      {links.map((link) => <Link onClick={() => setOpen(false)} key={link.href} href={link.href} className="display text-2xl font-bold">{link.label}</Link>)}
      <a href="/Noah_Larsen_Technology_Consulting_Resume.pdf" download className="mt-2 flex items-center gap-2 text-sm font-semibold text-[var(--blue)]">Download resume <ArrowUpRight size={15}/></a>
    </nav>}
  </header>;
}
