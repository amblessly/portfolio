import Image from "next/image";
import { siCplusplus, siCss, siGit, siGithub, siHtml5, siJavascript, siLinux, siMongodb, siMysql, siNextdotjs, siNodedotjs, siPostgresql, siPrisma, siPython, siReact, siTailwindcss, siTypescript, siVercel } from "simple-icons";
import Starfield from "@/components/Starfield";
import Reveal from "@/components/Reveal";
import Topbar from "@/components/Topbar";

const featuredProjects = [
  {
    index: "01",
    name: "SmartQueue PLMun",
    description: "An online queueing system for PLMun that allows students to join office queues and track their position before visiting university offices.",
    tags: ["Astro", "React", "TypeScript"],
    github: "https://github.com/amblessly/smartqueue-plmun",
    live: null as string | null,
    note: "Campus queueing system",
  },
  {
    index: "02",
    name: "Schedly",
    description: "A student productivity application for managing class schedules, tasks, notes, and study workflows in one place.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    github: "https://github.com/amblessly/schedly",
    live: null as string | null,
    note: "Scheduling web app",
  },
  {
    index: "03",
    name: "Snapcrate Photobooth",
    description: "A browser-based photobooth featuring timed camera captures, live filters, customizable layouts, and sticker editing.",
    tags: ["JavaScript", "Vite", "Tailwind CSS"],
    github: "https://github.com/amblessly/photobooth",
    live: "https://amblessly.github.io/photobooth/",
    note: "Browser photobooth",
  },
];

const moreProjects = [
  {
    index: "04",
    name: "Delta Dashboard",
    description: "A prototype dashboard for student identification and health-data workflows, featuring student profiles, selection, and sensor-reading displays.",
    tags: ["JavaScript", "Node.js", "PostgreSQL"],
    github: "https://github.com/amblessly/delta-dashboard",
    live: null as string | null,
    note: "Prototype",
  },
  {
    index: "05",
    name: "AERIS Project",
    description: "A Python-based engineering test terminal with a web console for simulation-driven experiments and a SQLite-backed dashboard.",
    tags: ["Python", "SQLite"],
    github: "https://github.com/amblessly/aeris-project",
    live: null as string | null,
    note: "Engineering tool",
  },
  {
    index: "06",
    name: "ATM Machine",
    description: "A C++ console application that simulates common ATM operations using object-oriented programming.",
    tags: ["C++", "OOP"],
    github: "https://github.com/amblessly/atm-machine-c-",
    live: null as string | null,
    note: "Console simulation",
  },
];

const skillGroups = [
  { label: "Languages", items: ["Java", "C++", "JavaScript", "TypeScript", "Python"] },
  { label: "Frontend", items: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"] },
  { label: "Backend & Database", items: ["Node.js", "MySQL", "MongoDB", "PostgreSQL", "Prisma"] },
  { label: "Tools & Workflow", items: ["Git", "GitHub", "Linux", "VS Code", "Vercel"] },
];

function GitHubIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (<svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-.885-.014-1.737-2.782.62-3.369-1.37-3.369-1.37-.454-1.184-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.072 1.531 1.056 1.531 1.056.892 1.565 2.341 1.113 2.91.851.091-.662.35-1.113.636-1.369-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.029-2.754-.103-.26-.446-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.07c.85.004 1.705.118 2.504.345 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.718 1.028 1.634 1.028 2.754 0 3.941-2.339 4.808-4.566 5.062.359.318.678.944.678 1.903 0 1.374-.012 2.482-.012 2.82 0 .273.18.591.688.491C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" /></svg>);
}
function LinkedInIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (<svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>);
}
function ArrowUpRight({ className = "w-4 h-4" }: { className?: string }) {
  return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" /></svg>);
}

function BrandIcon({ path, color, className = "h-[18px] w-[18px]" }: { path: string; color: string; className?: string }) {
  return (<svg viewBox="0 0 24 24" fill={color} className={className} aria-hidden="true"><path d={path} /></svg>);
}
function TechIcon({ name }: { name: string }) {
  const common = "h-[18px] w-[18px]";
  const simple: Record<string, { path: string; hex: string }> = {
    "C++": { path: siCplusplus.path, hex: siCplusplus.hex },
    JavaScript: { path: siJavascript.path, hex: siJavascript.hex },
    TypeScript: { path: siTypescript.path, hex: siTypescript.hex },
    Python: { path: siPython.path, hex: siPython.hex },
    React: { path: siReact.path, hex: siReact.hex },
    "Next.js": { path: siNextdotjs.path, hex: siNextdotjs.hex },
    HTML5: { path: siHtml5.path, hex: siHtml5.hex },
    CSS3: { path: siCss.path, hex: siCss.hex },
    "Tailwind CSS": { path: siTailwindcss.path, hex: siTailwindcss.hex },
    "Node.js": { path: siNodedotjs.path, hex: siNodedotjs.hex },
    MySQL: { path: siMysql.path, hex: siMysql.hex },
    MongoDB: { path: siMongodb.path, hex: siMongodb.hex },
    PostgreSQL: { path: siPostgresql.path, hex: siPostgresql.hex },
    Prisma: { path: siPrisma.path, hex: siPrisma.hex },
    Git: { path: siGit.path, hex: siGit.hex },
    GitHub: { path: siGithub.path, hex: siGithub.hex },
    Linux: { path: siLinux.path, hex: siLinux.hex },
    Vercel: { path: siVercel.path, hex: siVercel.hex },
  };
  const brand = simple[name];
  if (brand) {
    const color = ["Next.js", "GitHub", "Vercel", "Prisma"].includes(name) ? "#EAF2F8" : "#" + brand.hex;
    return <BrandIcon path={brand.path} color={color} className={common} />;
  }
  if (name === "Java") {
    return (<svg viewBox="0 0 128 128" className={common} aria-hidden="true"><path fill="#EA2D2E" d="M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zM44.629 84.455s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336z"/><path fill="#EA2D2E" d="M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 .001-42.731 10.67-22.324 34.187z"/><path fill="#EA2D2E" d="M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326 9.39-.789 18.813-2.474 18.813-2.474s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958 10.832-5.239 19.644-4.643 19.644-4.643zM90.609 93.041c23.421-12.167 12.591-23.86 5.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725 0-.002.359-.327.468-.617z"/><path fill="#EA2D2E" d="M76.491 1.587S89.459 14.563 64.188 34.51c-20.266 16.006-4.621 25.13-.007 35.559-11.831-10.673-20.509-20.07-14.688-28.815C58.041 28.42 81.722 22.195 76.491 1.587z"/><path fill="#0074BD" d="M52.214 126.021c22.476 1.437 57-.8 57.817-11.436 0 0-1.571 4.032-18.577 7.231-19.186 3.612-42.854 3.191-56.887.874 0 .001 2.875 2.381 17.647 3.331z"/></svg>);
  }
  if (name === "VS Code") {
    return (<svg viewBox="0 0 24 24" className={common} aria-hidden="true"><path fill="#007ACC" d="M23.15 2.587 18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z"/></svg>);
  }
  return <span className="h-1.5 w-1.5 rounded-full bg-[#a7d8ff]" />;
}

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#070a10] text-[#edf2f6]">
      <Starfield />
      <div className="pixel-overlay pointer-events-none fixed inset-0 z-0 opacity-20" />
      <div className="scanline-overlay pointer-events-none fixed inset-0 z-0 opacity-[0.08]" />
      <Topbar />

      <main className="relative z-10">
        <section id="home" className="mx-auto max-w-6xl px-6 pt-28 sm:pt-32 pb-14 sm:pb-16">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <Reveal>
              <div className="max-w-3xl">
                <p className="eyebrow mb-6">First-Year Computer Science Student</p>
                <h1 className="display text-balance">
                  Building software that solves{" "}
                  <span className="block text-[#a7d8ff]">real problems.</span>
                </h1>
                <p className="lead mt-6 sm:mt-8 max-w-2xl">
                  I&apos;m a Computer Science student at PLMun who enjoys building web applications and exploring how software can solve practical problems.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a href="#projects" className="btn-primary">View Projects <ArrowUpRight className="w-4 h-4" /></a>
                  <a href="#contact" className="btn-secondary">Get in Touch</a>
                </div>
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#93a0ac]">
                  <span>Muntinlupa City, Philippines</span>
                  <span className="text-white/20">/</span>
                  <span>Exploring full-stack development</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} y={24}>
              <div className="surface p-5 sm:p-6 max-w-[30rem] lg:justify-self-end w-full lg:-translate-y-16">
                <div className="flex items-center gap-5">
                  <div className="relative h-28 w-28 sm:h-32 sm:w-32 overflow-hidden rounded-[14px] border border-white/10 bg-[#101722] shrink-0">
                    <Image src="https://avatars.githubusercontent.com/u/251486973?v=4" alt="Portrait of Blessly Chris Hanz T. Luison" fill className="object-cover" priority sizes="128px" />
                  </div>
                  <div className="min-w-0">
                    <p className="eyebrow mb-3">Hello, I&apos;m</p>
                    <p className="text-2xl font-semibold tracking-tight text-[#f6f8fa] leading-tight">Blessly Chris Hanz T. Luison</p>
                    <p className="mt-3 text-sm leading-7 text-[#98a4b0]">Exploring software development through personal projects and continuous learning.</p>
                  </div>
                </div>
                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-3">
                  <a href="https://github.com/amblessly" target="_blank" rel="noopener noreferrer" className="project-link"><GitHubIcon className="w-4 h-4" />GitHub</a>
                  <a href="https://www.linkedin.com/in/blessly-chris-hanz-t-l-625119415/" target="_blank" rel="noopener noreferrer" className="project-link"><LinkedInIcon className="w-4 h-4" />LinkedIn</a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="about" className="rule scroll-mt-24">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
            <div className="grid gap-12 lg:grid-cols-[.42fr_.58fr]">
              <Reveal>
                <div>
                  <p className="eyebrow mb-5">01 / About</p>
                  <h2 className="h2">A student who learns<br />{" "}<span className="text-[#a7d8ff]">by building.</span></h2>
                </div>
              </Reveal>
              <div className="space-y-8">
                <Reveal delay={80}>
                  <div className="space-y-5 max-w-2xl">
                    <p className="body">I&apos;m interested in software development and problem-solving, especially the process of breaking an idea down and turning it into something that works. Most of what I learn comes from personal projects, coursework, and hands-on practice.</p>
                    <p className="body">Outside of web projects, I also explore AI tools, robotics, and electronics. Each project is a chance to strengthen my programming fundamentals.</p>
                  </div>
                </Reveal>
                <Reveal delay={140}>
                  <div className="surface-md p-6 sm:p-7">
                    <p className="eyebrow mb-4">Education</p>
                    <p className="text-xl font-semibold tracking-tight text-[#f3f6f8]">B.S. Computer Science</p>
                    <p className="mt-2 text-sm leading-7 text-[#9aa6b2]">Pamantasan ng Lungsod ng Muntinlupa (PLMun)</p>
                    <p className="mt-1 text-sm text-[#8d99a5]">First-year student</p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="rule scroll-mt-24">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
            <Reveal>
              <div className="max-w-2xl">
                <p className="eyebrow mb-5">02 / Technical Skills</p>
                <h2 className="h2">Tools and technologies<br />{" "}<span className="text-[#a7d8ff]">I work with.</span></h2>
                <p className="body mt-6">Technologies I use while learning and building software.</p>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {skillGroups.map((group, i) => (
                <Reveal key={group.label} delay={i * 70}>
                  <div className="surface p-6 sm:p-7 h-full">
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold tracking-tight text-[#f3f6f8]">{group.label}</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {group.items.map((item) => (
                        <div key={item} className="tech-chip">
                          <span className="icon-box"><TechIcon name={item} /></span>
                          <span className="truncate text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section id="projects" className="rule scroll-mt-24">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
            <Reveal>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="eyebrow mb-5">03 / Projects</p>
                  <h2 className="h2">Selected projects<br />{" "}<span className="text-[#a7d8ff]">and experiments.</span></h2>
                  <p className="body mt-6">A few projects where I put what I&apos;m learning into practice.</p>
                </div>
                <a href="https://github.com/amblessly?tab=repositories" target="_blank" rel="noopener noreferrer" className="project-link w-fit">All repositories <ArrowUpRight className="w-4 h-4" /></a>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-5">
              <Reveal>
                <article className="surface overflow-hidden">
                  <div className="grid lg:grid-cols-[.9fr_1.1fr]">
                    <div className="p-7 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(167,216,255,.14),transparent_45%),linear-gradient(180deg,rgba(255,255,255,.02),rgba(255,255,255,0))]">
                      <p className="eyebrow mb-4">Featured / {featuredProjects[0].index}</p>
                      <p className="text-sm text-[#8ea0af]">{featuredProjects[0].note}</p>
                      <div className="mt-16 sm:mt-24">
                        <p className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] leading-[0.95] text-[#f6f8fa]">{featuredProjects[0].name}</p>
                      </div>
                    </div>
                    <div className="p-7 sm:p-8 flex flex-col">
                      <div className="flex flex-wrap gap-2 mb-6">
                        {featuredProjects[0].tags.map(t => <span key={t} className="tag">{t}</span>)}
                      </div>
                      <p className="body max-w-2xl flex-1">{featuredProjects[0].description}</p>
                      <div className="mt-8 flex flex-wrap gap-3">
                        <a href={featuredProjects[0].github} target="_blank" rel="noopener noreferrer" className="project-link"><GitHubIcon className="w-4 h-4" />Source code</a>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>

              <div className="grid gap-5 md:grid-cols-2">
                {featuredProjects.slice(1).map((p, i) => (
                  <Reveal key={p.name} delay={i * 90}>
                    <article className="surface p-7 sm:p-8 h-full flex flex-col">
                      <div className="flex items-start justify-between gap-4 mb-8">
                        <div>
                          <p className="eyebrow mb-3">{p.index}</p>
                          <h3 className="text-2xl font-semibold tracking-tight text-[#f6f8fa]">{p.name}</h3>
                          <p className="mt-2 text-sm text-[#8ea0af]">{p.note}</p>
                        </div>
                        {p.live && <span className="tag !border-emerald-400/20 !bg-emerald-400/[0.07] !text-emerald-300">Live</span>}
                      </div>
                      <p className="body flex-1">{p.description}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                      </div>
                      <div className="mt-7 flex flex-wrap gap-3">
                        <a href={p.github} target="_blank" rel="noopener noreferrer" className="project-link"><GitHubIcon className="w-4 h-4" />Source code</a>
                        {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="project-link"><ArrowUpRight className="w-4 h-4" />Live demo</a>}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="mt-14">
              <Reveal>
                <div className="flex items-center gap-4 mb-6">
                  <p className="eyebrow">Additional Projects</p>
                  <div className="h-px flex-1 bg-white/10" />
                </div>
              </Reveal>
              <div className="grid gap-5 md:grid-cols-3">
                {moreProjects.map((p, i) => (
                  <Reveal key={p.name} delay={i * 80}>
                    <article className="surface-md p-6 h-full flex flex-col">
                      <div className="flex items-start justify-between gap-3 mb-5">
                        <p className="font-mono text-xs text-[#7f8b96]">{p.index}</p>
                        <span className="text-[11px] text-[#8ea0af]">{p.note}</span>
                      </div>
                      <h3 className="text-xl font-semibold tracking-tight text-[#f3f6f8]">{p.name}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#98a4b0] flex-1">{p.description}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                      </div>
                      <div className="mt-6">
                        <a href={p.github} target="_blank" rel="noopener noreferrer" className="project-link"><GitHubIcon className="w-4 h-4" />Source code</a>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="rule scroll-mt-24">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
            <Reveal>
              <div className="surface p-8 sm:p-10 lg:p-12">
                <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                  <div className="max-w-2xl">
                    <p className="eyebrow mb-5">04 / Contact</p>
                    <h2 className="h2">Let&apos;s connect.</h2>
                    <p className="body mt-6 max-w-xl">Interested in a project or collaboration? Feel free to reach out.</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a href="https://github.com/amblessly" target="_blank" rel="noopener noreferrer" className="btn-secondary"><GitHubIcon className="w-4 h-4" />GitHub</a>
                    <a href="https://www.linkedin.com/in/blessly-chris-hanz-t-l-625119415/" target="_blank" rel="noopener noreferrer" className="btn-primary"><LinkedInIcon className="w-4 h-4" />LinkedIn</a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="rule relative z-10">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#d6dde4]">Blessly Chris Hanz T. Luison</p>
          <div className="flex items-center gap-5 text-sm text-[#8f9aa6]">
            <a href="https://github.com/amblessly" target="_blank" rel="noopener noreferrer" className="hover:text-[#dcebfa] transition">GitHub</a>
            <a href="https://www.linkedin.com/in/blessly-chris-hanz-t-l-625119415/" target="_blank" rel="noopener noreferrer" className="hover:text-[#dcebfa] transition">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
