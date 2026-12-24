"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Topbar() {
  const [active, setActive] = useState("#home");
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const hiddenRef = useRef(false);

  useEffect(() => {
    const ids = ["home", "about", "skills", "projects", "contact"];
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) setActive(`#${id}`); });
      }, { rootMargin: "-30% 0px -55% 0px", threshold: 0 });
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => {
      const shouldHide = window.scrollY > 24;
      if (shouldHide !== hiddenRef.current) {
        hiddenRef.current = shouldHide;
        setHidden(shouldHide);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 sm:pt-5 transition-transform duration-300 ease-out motion-reduce:transition-none ${hidden ? "-translate-y-[calc(100%+2rem)]" : "translate-y-0"}`}>
      <div className="mx-auto max-w-6xl nav-shell">
        <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5">
          <a href="#home" className="inline-flex items-center font-mono text-sm font-semibold tracking-wide text-[#eef3f7]" onClick={() => setOpen(false)}>
            blessly<span className="text-[#a7d8ff]">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            {links.map((l) => {
              const isActive = active === l.href;
              return (
                <a key={l.href} href={l.href} className={`nav-link ${isActive ? "nav-link-active" : ""}`} aria-current={isActive ? "true" : undefined}>
                  <span className="relative">
                    {l.label}
                    <span className="absolute -bottom-2 left-0 h-px bg-[#a7d8ff] transition-all duration-200" style={{ width: isActive ? "100%" : "0%" }} />
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a href="https://github.com/amblessly" target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex project-link !py-2 !px-3.5">GitHub</a>
            <button type="button" className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] text-[#d8e1e8]" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(v => !v)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
              </svg>
            </button>
          </div>
        </div>

        <div id="mobile-nav" className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-72 border-t border-white/10" : "max-h-0"}`}>
          <div className="px-4 py-3 flex flex-col">
            {links.map((l) => {
              const isActive = active === l.href;
              return <a key={l.href} href={l.href} onClick={() => setOpen(false)} className={`rounded-xl px-3 py-3 text-sm ${isActive ? "bg-white/[0.04] text-[#eef4f8]" : "text-[#9aa6b2]"}`}>{l.label}</a>;
            })}
            <a href="https://github.com/amblessly" target="_blank" rel="noopener noreferrer" className="rounded-xl px-3 py-3 text-sm text-[#9aa6b2]">GitHub</a>
          </div>
        </div>
      </div>
    </header>
  );
}
