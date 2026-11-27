import { Disc3, Home, Mail, User } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

function GitHubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function LinkedInIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}

export default function TopBar({ view, onNavigate, onOpenProfile }) {
  return (
    <header className="sticky top-0 z-40 flex h-12 items-center justify-between border-b border-white/10 bg-zinc-950/85 px-3 backdrop-blur-md sm:px-5">
      {/* Left: Mode / Screen Icons */}
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          title="Home"
          className={`flex h-9 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition ${
            view === 'home'
              ? 'bg-pink-500/20 text-pink-300 ring-1 ring-pink-500/40'
              : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
          }`}
        >
          <Home className="h-4 w-4" />
          <span className="hidden sm:inline">Home</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('tracks')}
          title="Projects"
          className={`flex h-9 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition ${
            view === 'tracks'
              ? 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/40'
              : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
          }`}
        >
          <Disc3 className="h-4 w-4" />
          <span className="hidden sm:inline">Projects</span>
        </button>

        <button
          type="button"
          onClick={onOpenProfile}
          title="Profile (Experience & Skills)"
          className="flex h-9 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-zinc-400 transition hover:bg-white/5 hover:text-amber-300"
        >
          <User className="h-4 w-4" />
          <span className="hidden sm:inline">Profile</span>
        </button>
      </div>

      {/* Right: Socials + osu!lazer Player Pill */}
      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-1 sm:flex">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            title="GitHub"
            className="rounded-md p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            <GitHubIcon />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            title="LinkedIn"
            className="rounded-md p-2 text-zinc-400 transition hover:bg-white/5 hover:text-cyan-300"
          >
            <LinkedInIcon />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            title="Email"
            className="rounded-md p-2 text-zinc-400 transition hover:bg-white/5 hover:text-pink-300"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={onOpenProfile}
          className="group flex items-center gap-2.5 rounded-md border border-white/10 bg-zinc-900/90 py-1 pl-3 pr-1.5 transition hover:border-pink-500/50 hover:bg-zinc-800"
        >
          <span className="text-xs font-medium text-zinc-200 group-hover:text-white">
            {PROFILE.handle}
          </span>
          <img
            src={PROFILE.photo}
            alt={PROFILE.name}
            className="h-7 w-7 rounded object-cover ring-1 ring-white/20"
          />
        </button>
      </div>
    </header>
  )
}
