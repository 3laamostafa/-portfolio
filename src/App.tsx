import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import NodeCanvas from './components/NodeCanvas'
import {
  contact,
  education,
  experience,
  familiarWith,
  navLinks,
  profile,
  projects,
  skillGroups,
} from './data'

gsap.registerPlugin(ScrollTrigger)

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function SectionHeading({ kicker, title }: { kicker: string; title: React.ReactNode }) {
  return (
    <div className="mb-12" data-reveal>
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-cyan">{kicker}</p>
      <h2 className="font-display text-4xl leading-tight sm:text-5xl">{title}</h2>
    </div>
  )
}

function ArrowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.28.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45Z" />
    </svg>
  )
}

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState<string>('home')

  useEffect(() => {
    const reduced = reducedMotion()
    const amp = reduced ? 0.55 : 1

    const lenis = new Lenis({ duration: reduced ? 0.9 : 1.25, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      /* Hero entrance */
      gsap.fromTo(
        '[data-hero-line] > span',
        { yPercent: 115 },
        { yPercent: 0, duration: 1.15, ease: 'power4.out', stagger: 0.12, delay: 0.15 },
      )
      gsap.fromTo(
        '[data-hero-fade]',
        { opacity: 0, y: 26 * amp },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.12, delay: 0.55 },
      )
      gsap.fromTo(
        '[data-hero-portrait]',
        { opacity: 0, x: 90 * amp, rotate: 2.5 },
        { opacity: 1, x: 0, rotate: 0, duration: 1.3, ease: 'power3.out', delay: 0.4 },
      )
      /* Portrait slow drift on scroll */
      gsap.to('[data-hero-portrait]', {
        y: -46 * amp,
        ease: 'none',
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 0.6 },
      })

      /* Side entrances, alternating — the Sonora feel */
      gsap.utils.toArray<HTMLElement>('[data-enter]').forEach((el) => {
        const dir = el.dataset.enter === 'left' ? -1 : 1
        gsap.fromTo(
          el,
          { opacity: 0, xPercent: 34 * dir * amp, y: 24 * amp },
          {
            opacity: 1,
            xPercent: 0,
            y: 0,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        )
      })

      /* Gentle reveals */
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 38 * amp },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        )
      })

      /* Skill chips cascade */
      gsap.utils.toArray<HTMLElement>('[data-chips]').forEach((group) => {
        gsap.fromTo(
          group.children,
          { opacity: 0, y: 18 * amp, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            ease: 'back.out(1.6)',
            stagger: 0.055,
            scrollTrigger: { trigger: group, start: 'top 90%', once: true },
          },
        )
      })

      /* Big philosophy line drifts with scroll */
      gsap.fromTo(
        '[data-drift]',
        { xPercent: 2.5 * amp },
        {
          xPercent: -2.5 * amp,
          ease: 'none',
          scrollTrigger: { trigger: '[data-drift]', start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        },
      )
    }, rootRef)

    /* Scrollspy */
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el)
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-38% 0px -55% 0px' },
    )
    sections.forEach((s) => spy.observe(s))

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => {
      window.clearTimeout(refresh)
      spy.disconnect()
      ctx.revert()
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  const goTo = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const marqueeItems = [
    'C#', 'ASP.NET Core', 'Entity Framework Core', 'SQL Server', 'LINQ',
    'RESTful APIs', 'JWT Auth', 'Clean Architecture', 'Bootstrap 5', 'JavaScript',
  ]

  return (
    <div ref={rootRef} className="grain relative min-h-screen">
      {/* ---------- Nav ---------- */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <button onClick={() => goTo('home')} className="flex items-center gap-3" aria-label="Back to top">
            <img src={profile.logo} alt="" className="h-9 w-9 object-contain" />
            <span className="text-left leading-tight">
              <span className="block font-display text-lg font-semibold">Alaa Zedan</span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                Full-Stack .NET Developer
              </span>
            </span>
          </button>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Sections">
            {navLinks.map((l) => (
              <button
                key={l.id}
                onClick={() => goTo(l.id)}
                className={`relative text-sm transition-colors hover:text-white ${
                  active === l.id ? 'text-cyan' : 'text-muted'
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-cyan transition-all duration-500 ${
                    active === l.id ? 'w-full' : 'w-0'
                  }`}
                />
              </button>
            ))}
            <a href={profile.cvUrl} download className="btn btn-primary !px-5 !py-2 text-sm">
              Download CV
            </a>
          </nav>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 top-0 h-px w-full bg-paper transition-transform duration-300 ${menuOpen ? 'translate-y-[5px] rotate-45' : ''}`} />
              <span className={`absolute bottom-0 left-0 h-px w-full bg-paper transition-transform duration-300 ${menuOpen ? '-translate-y-[6px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
        <div
          className={`overflow-hidden transition-[max-height] duration-500 ease-out md:hidden ${
            menuOpen ? 'max-h-96' : 'max-h-0'
          }`}
        >
          <nav className="flex flex-col gap-1 px-5 pb-5" aria-label="Mobile sections">
            {navLinks.map((l) => (
              <button
                key={l.id}
                onClick={() => goTo(l.id)}
                className={`rounded-lg px-3 py-2.5 text-left text-base ${active === l.id ? 'bg-white/5 text-cyan' : 'text-paper'}`}
              >
                {l.label}
              </button>
            ))}
            <a href={profile.cvUrl} download className="btn btn-primary mt-2 justify-center">
              Download CV
            </a>
          </nav>
        </div>
      </header>

      {/* ---------- Hero ---------- */}
      <section id="home" className="relative overflow-hidden pt-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_75%_20%,rgba(37,194,232,0.13),transparent_65%)]" />
        <NodeCanvas className="pointer-events-none absolute inset-0 h-full w-full opacity-90 [mask-image:linear-gradient(to_bottom,black_72%,transparent)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-28 pt-14 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:pb-36 lg:pt-20">
          <div>
            <p data-hero-fade className="mb-5 font-mono text-xs uppercase tracking-[0.32em] text-cyan">
              Full-Stack .NET Web Developer
            </p>
            <h1 className="font-display text-[13.5vw] font-semibold leading-[1.02] sm:text-7xl lg:text-[5.4rem]">
              <span className="mask-line" data-hero-line><span>Alaa Mostafa</span></span>
              <span className="mask-line" data-hero-line>
                <span><em className="italic text-cyan">Zedan</em></span>
              </span>
            </h1>
            <p data-hero-fade className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
              {profile.tagline}
            </p>
            <div data-hero-fade className="mt-9 flex flex-wrap gap-4">
              <button onClick={() => goTo('projects')} className="btn btn-primary">
                View projects <ArrowIcon />
              </button>
              <a href={profile.cvUrl} download className="btn btn-ghost">
                Download CV
              </a>
              <button onClick={() => goTo('contact')} className="btn btn-ghost">
                Contact me
              </button>
            </div>
            <div data-hero-fade className="mt-10 flex items-center gap-5 text-muted">
              <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:-translate-y-0.5 hover:text-cyan">
                <GithubIcon />
              </a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:-translate-y-0.5 hover:text-cyan">
                <LinkedinIcon />
              </a>
              <a href={`mailto:${contact.email}`} className="font-mono text-sm transition hover:text-cyan">
                {contact.email}
              </a>
            </div>
          </div>
          <div data-hero-portrait className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <img
              src={profile.portrait}
              alt="Portrait of Alaa Mostafa Zedan"
              className="portrait-frame aspect-[3/4] w-full object-cover"
            />
            <div className="absolute -bottom-5 left-5 rounded-2xl border border-line bg-panel/90 px-5 py-3.5 backdrop-blur">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan">Core stack</p>
              <p className="mt-1 text-sm text-paper">C# · ASP.NET Core · EF Core · SQL Server</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Marquee ---------- */}
      <div className="relative overflow-hidden border-y border-line py-4" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-center">
              {marqueeItems.map((item) => (
                <span key={`${half}-${item}`} className="flex items-center font-display text-xl italic text-muted">
                  <span className="px-6">{item}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan/70" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- About ---------- */}
      <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8">
        <SectionHeading kicker="About" title={<>Backend at the core,<br /><em className="italic text-cyan">full-stack</em> by training.</>} />
        <div className="grid gap-10 lg:grid-cols-2">
          <div data-enter="left" className="space-y-5 text-lg leading-relaxed text-muted">
            {profile.about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div data-enter="right" className="card p-7">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">Education</p>
            <h3 className="mt-3 font-display text-2xl">{education.degree}</h3>
            <p className="mt-1 text-muted">{education.org}</p>
            <div className="my-6 h-px bg-line" />
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">Courses</p>
            <p className="mt-3 leading-relaxed text-muted">{education.courses}</p>
            <div className="my-6 h-px bg-line" />
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">Languages</p>
            <p className="mt-3 text-muted">{education.languages}</p>
          </div>
        </div>
      </section>

      {/* ---------- Skills ---------- */}
      <section id="skills" className="scroll-mt-16 border-y border-line bg-panel/40">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <SectionHeading kicker="Tech stack" title={<>What I build <em className="italic text-cyan">with.</em></>} />
          <div className="grid gap-6 md:grid-cols-3">
            {skillGroups.map((group, i) => (
              <div key={group.title} data-enter={i % 2 === 0 ? 'left' : 'right'} className="card p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-cyan">{group.note}</p>
                <h3 className="mb-6 mt-2 font-display text-2xl">{group.title}</h3>
                <div data-chips className="flex flex-wrap gap-2.5">
                  {group.skills.map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p data-reveal className="mt-8 text-sm text-faint">
            Also familiar with: {familiarWith.join(' · ')}
          </p>
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8">
        <SectionHeading kicker="Projects" title={<>Selected <em className="italic text-cyan">work.</em></>} />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <article
              key={project.id}
              data-enter={i % 2 === 0 ? 'left' : 'right'}
              className={`card overflow-hidden ${i === projects.length - 1 && projects.length % 2 === 1 ? 'md:col-span-2' : ''}`}
            >
              {project.image && (
                <div className="relative h-52 overflow-hidden sm:h-60">
                  <img src={project.image} alt={`${project.title} preview`} className="card-img h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1015] via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-ink/55 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper backdrop-blur">
                    Live
                  </span>
                </div>
              )}
              <div className="p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-cyan">{project.context}</p>
                <h3 className="mt-2 font-display text-3xl">{project.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span key={s} className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-muted">{s}</span>
                  ))}
                </div>
                {(project.liveUrl || project.repoUrl) && (
                  <div className="mt-7 flex flex-wrap gap-3">
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary !px-5 !py-2.5 text-sm">
                        Visit live site <ExternalIcon />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost !px-5 !py-2.5 text-sm">
                        <GithubIcon /> GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Drift line ---------- */}
      <div className="overflow-hidden py-6" aria-hidden="true">
        <p data-drift className="whitespace-nowrap text-center font-display text-4xl italic text-paper/25 sm:text-6xl">
          Clean architecture. Predictable APIs. Interfaces that respect the backend.
        </p>
      </div>

      {/* ---------- Experience ---------- */}
      <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8">
        <SectionHeading kicker="Experience" title={<>Training &amp; <em className="italic text-cyan">practice.</em></>} />
        <div className="space-y-6">
          {experience.map((item, i) => (
            <div key={item.role} data-enter={i % 2 === 0 ? 'left' : 'right'} className="card grid gap-4 p-7 sm:grid-cols-[1fr_1.4fr] sm:gap-10">
              <div>
                <h3 className="font-display text-2xl leading-snug">{item.role}</h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.22em] text-cyan">{item.org}</p>
              </div>
              <ul className="space-y-2.5 leading-relaxed text-muted">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section id="contact" className="relative overflow-hidden border-t border-line">
        <NodeCanvas className="pointer-events-none absolute inset-0 h-full w-full opacity-60 [mask-image:radial-gradient(ellipse_75%_80%_at_50%_45%,black_55%,transparent)]" />
        <div className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-28 text-center sm:px-8">
          <p data-reveal className="mb-4 font-mono text-xs uppercase tracking-[0.32em] text-cyan">Contact</p>
          <h2 data-reveal className="mx-auto max-w-3xl font-display text-5xl leading-tight sm:text-6xl">
            Let&apos;s build something <em className="italic text-cyan">solid.</em>
          </h2>
          <p data-reveal className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Open to .NET backend and full-stack opportunities. The fastest way to reach me is email.
          </p>
          <div data-reveal className="mt-10 flex flex-wrap justify-center gap-4">
            <a href={`mailto:${contact.email}`} className="btn btn-primary">
              {contact.email} <ArrowIcon />
            </a>
            <a href={contact.phoneHref} className="btn btn-ghost">{contact.phoneDisplay}</a>
          </div>
          <div data-reveal className="mt-6 flex flex-wrap justify-center gap-4">
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <LinkedinIcon /> LinkedIn <ExternalIcon />
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <GithubIcon /> GitHub <ExternalIcon />
            </a>
            <a href={profile.cvUrl} download className="btn btn-ghost">
              Download CV
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-faint sm:flex-row sm:px-8">
          <p className="flex items-center gap-3">
            <img src={profile.logo} alt="" className="h-8 w-8 object-contain" />
            © {new Date().getFullYear()} Alaa Mostafa Zedan
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.22em]">Full-Stack .NET Web Developer</p>
          <div className="flex items-center gap-5">
            <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-cyan"><GithubIcon /></a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-cyan"><LinkedinIcon /></a>
          </div>
        </div>
      </footer>
    </div>
  )
}
