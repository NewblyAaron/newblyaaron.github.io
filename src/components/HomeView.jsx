import { Disc3, Github, Mail, MapPin, User } from 'lucide-react'
import { EXPERIENCE, PROFILE, PROJECTS } from '../data/portfolio'

export default function HomeView({ onOpenTracks, onOpenProfile }) {
  return (
    <div className="relative flex min-h-[calc(100vh-3rem)] flex-col items-center justify-center overflow-hidden px-4 py-12">
      {/* osu!lazer + SDVX inspired background ribbons & glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-pink-500/15 blur-3xl" />
        <div className="absolute left-0 right-0 top-1/2 h-24 -translate-y-1/2 -rotate-3 bg-gradient-to-r from-cyan-500/10 via-pink-500/15 to-amber-500/10 blur-xl" />
      </div>

      {/* Main Horizontal Menu Strip */}
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
        {/* Top Tag */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-zinc-900/80 px-3.5 py-1 font-mono text-xs text-cyan-300 backdrop-blur">
          <MapPin className="h-3.5 w-3.5 text-pink-400" />
          <span>{PROFILE.location}</span>
        </div>

        {/* Centerpiece Circle + Skewed Bar */}
        <div className="relative flex w-full flex-col items-center justify-center gap-6 md:flex-row md:gap-0">
          {/* osu! Center Circle */}
          <button
            type="button"
            onClick={onOpenTracks}
            className="animate-beat group relative z-20 flex h-44 w-44 shrink-0 flex-col items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-pink-500 via-fuchsia-600 to-violet-700 text-center shadow-2xl transition-transform hover:scale-105 active:scale-95 sm:h-52 sm:w-52"
          >
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              className="mb-2 h-16 w-16 rounded-full border-2 border-white/80 object-cover shadow-md sm:h-20 sm:w-20"
            />
            <span className="text-lg font-bold tracking-tight text-white drop-shadow sm:text-xl">
              {PROFILE.name.split(' ')[0].toLowerCase()}!
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-pink-100/90">
              click to play
            </span>
          </button>

          {/* Skewed Menu Buttons (osu!lazer style) */}
          <div className="flex w-full max-w-xl flex-col gap-2 md:-ml-8 md:flex-row md:gap-0">
            <button
              type="button"
              onClick={onOpenTracks}
              className="group flex flex-1 items-center justify-center gap-2 bg-violet-600 px-6 py-4 text-sm font-semibold text-white shadow-lg transition hover:z-10 hover:-translate-y-0.5 hover:bg-violet-500 md:pl-12 md:-skew-x-12"
            >
              <span className="flex items-center gap-2 md:skew-x-12">
                <Disc3 className="h-4 w-4" />
                <span>Projects</span>
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenProfile}
              className="group flex flex-1 items-center justify-center gap-2 bg-amber-500 px-6 py-4 text-sm font-semibold text-zinc-950 shadow-lg transition hover:z-10 hover:-translate-y-0.5 hover:bg-amber-400 md:-skew-x-12"
            >
              <span className="flex items-center gap-2 md:skew-x-12">
                <User className="h-4 w-4" />
                <span>Profile</span>
              </span>
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-1 items-center justify-center gap-2 bg-lime-500 px-6 py-4 text-sm font-semibold text-zinc-950 shadow-lg transition hover:z-10 hover:-translate-y-0.5 hover:bg-lime-400 md:-skew-x-12"
            >
              <span className="flex items-center gap-2 md:skew-x-12">
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </span>
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="group flex flex-1 items-center justify-center gap-2 bg-pink-600 px-6 py-4 text-sm font-semibold text-white shadow-lg transition hover:z-10 hover:-translate-y-0.5 hover:bg-pink-500 md:-skew-x-12"
            >
              <span className="flex items-center gap-2 md:skew-x-12">
                <Mail className="h-4 w-4" />
                <span>Contact</span>
              </span>
            </a>
          </div>
        </div>

        {/* Subtitle & Quick Stats */}
        <div className="mt-10 max-w-xl space-y-3 text-center">
          <h1 className="text-xl font-bold text-white sm:text-2xl">{PROFILE.role}</h1>
          <p className="text-sm leading-relaxed text-zinc-400">{PROFILE.summary}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 font-mono text-xs text-zinc-400">
            <span className="rounded-md border border-white/10 bg-zinc-900/80 px-2.5 py-1">
              <strong className="text-cyan-400">{PROJECTS.length}</strong> projects
            </span>
            <span className="rounded-md border border-white/10 bg-zinc-900/80 px-2.5 py-1">
              <strong className="text-amber-400">{EXPERIENCE.length}</strong> roles
            </span>
            <span className="rounded-md border border-white/10 bg-zinc-900/80 px-2.5 py-1">
              Rails · Laravel · Go · React
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
