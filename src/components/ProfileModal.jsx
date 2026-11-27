import { useEffect, useRef, useState } from 'react'
import { Briefcase, Code2, GraduationCap, Mail, MapPin, X } from 'lucide-react'
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILLS } from '../data/portfolio'

const SECTIONS = [
  { id: 'me', label: 'me!' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
]

export default function ProfileModal({ open, onClose }) {
  const [activeSection, setActiveSection] = useState('me')
  const sectionRefs = {
    me: useRef(null),
    skills: useRef(null),
    experience: useRef(null),
  }

  useEffect(() => {
    if (!open) return
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  function scrollToSection(id) {
    setActiveSection(id)
    sectionRefs[id]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end justify-center px-3 pt-12 transition-opacity duration-300 sm:px-8 ${
        open ? 'bg-black/75 opacity-100 backdrop-blur-sm' : 'pointer-events-none bg-black/0 opacity-0'
      }`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label="User Profile"
    >
      <div
        className={`flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border border-b-0 border-white/15 bg-zinc-900 shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-y-0' : 'translate-y-full'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Profile Banner (osu! web / lazer style) */}
        <div className="relative shrink-0 border-b border-white/10 bg-gradient-to-r from-pink-950/70 via-zinc-900 to-cyan-950/70 p-5 sm:p-6">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="absolute right-4 top-4 rounded-lg border border-white/10 bg-zinc-950/70 p-2 text-zinc-400 transition hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:pr-10">
            <div className="flex items-center gap-4">
              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                className="h-16 w-16 rounded-2xl border-2 border-pink-400/70 object-cover shadow-lg sm:h-20 sm:w-20"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold text-white sm:text-2xl">{PROFILE.name}</h2>
                  <span className="rounded bg-pink-500/20 px-2 py-0.5 font-mono text-xs text-pink-300">
                    @{PROFILE.handle}
                  </span>
                </div>
                <p className="text-sm font-medium text-cyan-300">{PROFILE.role}</p>
                <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 text-pink-400" />
                  <span>{PROFILE.location}</span>
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex gap-4 rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-2.5 text-center">
              <div>
                <p className="font-mono text-lg font-bold text-amber-400">{EXPERIENCE.length}</p>
                <p className="font-mono text-[10px] uppercase text-zinc-400">Roles</p>
              </div>
              <div className="border-x border-white/10 px-4">
                <p className="font-mono text-lg font-bold text-cyan-400">{PROJECTS.length}</p>
                <p className="font-mono text-[10px] uppercase text-zinc-400">Projects</p>
              </div>
              <div>
                <p className="font-mono text-lg font-bold text-pink-400">BS IT</p>
                <p className="font-mono text-[10px] uppercase text-zinc-400">ADNU</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section Jump Tabs */}
        <div className="flex shrink-0 gap-1 overflow-x-auto border-b border-white/10 bg-zinc-950/60 px-5 pt-2">
          {SECTIONS.map((section) => {
            const isActive = activeSection === section.id
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollToSection(section.id)}
                className={`shrink-0 border-b-2 px-4 py-2.5 text-xs font-semibold transition ${
                  isActive
                    ? 'border-pink-400 text-white'
                    : 'border-transparent text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {section.label}
              </button>
            )
          })}
        </div>

        {/* Scrollable Sheet Body: me! & Contact -> Skills -> Experience */}
        <div className="osu-scroll min-h-0 flex-1 space-y-8 overflow-y-auto p-5 sm:p-6">
          {/* 1. me! & Contact */}
          <section ref={sectionRefs.me} className="scroll-mt-4 space-y-4">
            <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-5">
              <h3 className="mb-2 font-mono text-xs uppercase tracking-wider text-pink-400">
                me!
              </h3>
              <p className="text-sm leading-relaxed text-zinc-300">{PROFILE.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                {PROFILE.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-5">
                <div className="mb-2 flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-amber-400" />
                  <h3 className="text-sm font-semibold text-white">Education</h3>
                </div>
                <p className="font-medium text-zinc-100">{EDUCATION.school}</p>
                <p className="text-sm text-cyan-300">{EDUCATION.degree}</p>
                <p className="mt-1 font-mono text-xs text-zinc-400">
                  {EDUCATION.period} · {EDUCATION.location}
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-zinc-950/70 p-5">
                <div>
                  <h3 className="text-sm font-semibold text-white">Contact</h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Open to Full Stack, Backend, and API Engineer roles (remote or hybrid/onsite in the Philippines).
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-pink-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-pink-500"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-cyan-400/50"
                  >
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-cyan-400/50"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </section>

          <hr className="border-white/10" />

          {/* 2. Skills */}
          <section ref={sectionRefs.skills} className="scroll-mt-4 space-y-4">
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
              <Code2 className="h-4 w-4 text-pink-400" />
              <span>Skills</span>
            </h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {SKILLS.map((skillGroup) => (
                <div
                  key={skillGroup.group}
                  className="rounded-xl border border-white/10 bg-zinc-950/70 p-4"
                >
                  <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    {skillGroup.group}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {skillGroup.items.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-white/10 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <hr className="border-white/10" />

          {/* 3. Experience */}
          <section ref={sectionRefs.experience} className="scroll-mt-4 space-y-4">
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
              <Briefcase className="h-4 w-4 text-pink-400" />
              <span>Experience</span>
            </h3>
            <div className="space-y-6 border-l border-white/15 pl-5">
              {EXPERIENCE.map((job) => (
                <article key={`${job.company}-${job.role}`} className="relative space-y-1.5">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-zinc-900 bg-cyan-400" />
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <div>
                      <h4 className="font-semibold text-white">{job.role}</h4>
                      <p className="text-sm text-cyan-300">
                        {job.company} <span className="text-zinc-500">· {job.location}</span>
                      </p>
                    </div>
                    <span className="font-mono text-xs text-zinc-400">{job.period}</span>
                  </div>
                  <ul className="space-y-1 pt-1 text-sm leading-relaxed text-zinc-400">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
