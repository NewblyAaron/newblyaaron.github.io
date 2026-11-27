import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Search, Shuffle, User } from 'lucide-react'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolio'

function formatCategories(category) {
  return Array.isArray(category) ? category.join(' · ') : category
}

function getTrackBadge(period) {
  if (period.includes('Present')) return { label: 'ACTIVE', style: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40' }
  if (period.includes('Contributor')) return { label: 'CONTRIB', style: 'bg-pink-500/20 text-pink-300 border-pink-400/40' }
  return { label: 'SHIPPED', style: 'bg-lime-500/20 text-lime-300 border-lime-400/40' }
}

export default function TrackSelectView({ onBack, onOpenProfile }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [selectedTitle, setSelectedTitle] = useState(PROJECTS[0].title)

  const filteredTracks = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === 'All' ||
        (Array.isArray(project.category)
          ? project.category.includes(activeCategory)
          : project.category === activeCategory)

      if (!matchesCategory) return false
      if (!q) return true

      return (
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.stack.some((tech) => tech.toLowerCase().includes(q))
      )
    })
  }, [activeCategory, query])

  const selectedTrack =
    filteredTracks.find((p) => p.title === selectedTitle) ?? filteredTracks[0] ?? PROJECTS[0]

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.target.tagName === 'INPUT' || filteredTracks.length === 0) return
      const currentIndex = filteredTracks.findIndex((p) => p.title === selectedTrack.title)
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        const next = filteredTracks[(currentIndex + 1) % filteredTracks.length]
        setSelectedTitle(next.title)
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        const prev = filteredTracks[(currentIndex - 1 + filteredTracks.length) % filteredTracks.length]
        setSelectedTitle(prev.title)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [filteredTracks, selectedTrack.title])

  function handleRandom() {
    if (filteredTracks.length <= 1) return
    const others = filteredTracks.filter((p) => p.title !== selectedTrack.title)
    const pick = others[Math.floor(Math.random() * others.length)]
    setSelectedTitle(pick.title)
  }

  const badge = getTrackBadge(selectedTrack.period)

  return (
    <div className="flex min-h-[calc(100vh-3rem)] flex-col justify-between bg-zinc-950">
      {/* Main Split-Screen Area */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-6 p-4 sm:p-6 lg:grid-cols-12">
        {/* Left Panel: Selected Track Details */}
        <section className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 shadow-2xl lg:col-span-5">
          {/* Beatmap / Track Banner */}
          <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-zinc-950">
            {selectedTrack.image ? (
              <img
                src={selectedTrack.image}
                alt={selectedTrack.title}
                className={`h-full w-full ${
                  selectedTrack.imageFit === 'contain'
                    ? 'bg-zinc-950 object-contain p-5'
                    : 'object-cover object-top'
                }`}
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-cyan-950/60 via-zinc-950 to-pink-950/60 p-5">
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-300/80">
                  {formatCategories(selectedTrack.category)}
                </span>
                <p className="font-mono text-lg font-bold text-white/80">{selectedTrack.title}</p>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
            <span
              className={`absolute left-4 top-4 rounded border px-2 py-0.5 font-mono text-[11px] font-semibold ${badge.style}`}
            >
              {badge.label}
            </span>
          </div>

          {/* Track Metadata & Description */}
          <div className="flex flex-1 flex-col justify-between space-y-5 p-5 sm:p-6">
            <div className="space-y-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-white">
                  {selectedTrack.title}
                </h1>
                <p className="mt-0.5 font-mono text-xs text-cyan-400">{selectedTrack.period}</p>
              </div>

              {/* osu!-style Attribute Strip */}
              <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-zinc-950/80 p-3 text-center">
                <div>
                  <p className="font-mono text-[10px] uppercase text-zinc-500">Mode</p>
                  <p className="mt-0.5 text-xs font-semibold text-zinc-200">
                    {formatCategories(selectedTrack.category)}
                  </p>
                </div>
                <div className="border-x border-white/10">
                  <p className="font-mono text-[10px] uppercase text-zinc-500">Stack</p>
                  <p className="mt-0.5 text-xs font-semibold text-pink-300">
                    {selectedTrack.stack.length} techs
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase text-zinc-500">Status</p>
                  <p className="mt-0.5 text-xs font-semibold text-cyan-300">{badge.label}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-zinc-300">{selectedTrack.description}</p>

              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTrack.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <a
              href={selectedTrack.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
            >
              <span>Open Project / Repository</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        {/* Right Panel: Search, Filter & Track Carousel */}
        <section className="flex flex-col space-y-4 lg:col-span-7">
          {/* osu!lazer Search & Star-Rating-Inspired Filter Bar */}
          <div className="space-y-3 rounded-2xl border border-white/10 bg-zinc-900/70 p-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects by title, stack, or keyword..."
                className="w-full rounded-xl border border-white/10 bg-zinc-950 py-2.5 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            {/* Rainbow Difficulty Gradient Strip */}
            <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-cyan-400 via-lime-400 via-amber-400 to-pink-500 opacity-80" />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {PROJECT_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                        isActive
                          ? 'bg-cyan-400 text-zinc-950'
                          : 'border border-white/10 bg-zinc-950 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>
              <span className="font-mono text-xs text-zinc-400">
                {filteredTracks.length} {filteredTracks.length === 1 ? 'project' : 'projects'}
              </span>
            </div>
          </div>

          {/* Scrollable Track List */}
          <div className="osu-scroll max-h-[58vh] space-y-2.5 overflow-y-auto pr-1">
            {filteredTracks.length === 0 ? (
              <div className="rounded-xl border border-white/10 bg-zinc-900/40 p-8 text-center text-sm text-zinc-400">
                No projects match "{query}".
              </div>
            ) : (
              filteredTracks.map((project) => {
                const isSelected = project.title === selectedTrack.title
                const itemBadge = getTrackBadge(project.period)

                return (
                  <button
                    key={project.title}
                    type="button"
                    onClick={() => setSelectedTitle(project.title)}
                    className={`group relative flex w-full items-center justify-between overflow-hidden rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'translate-x-1 border-cyan-400/70 bg-zinc-900 shadow-lg shadow-cyan-500/10'
                        : 'border-white/10 bg-zinc-900/50 hover:translate-x-1 hover:border-pink-500/50 hover:bg-zinc-900/90'
                    }`}
                  >
                    {/* Left accent bar */}
                    <span
                      className={`absolute bottom-0 left-0 top-0 w-1.5 ${
                        isSelected ? 'bg-cyan-400' : 'bg-pink-500/40 group-hover:bg-pink-400'
                      }`}
                    />

                    <div className="relative z-10 flex-1 py-3.5 pl-5 pr-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${itemBadge.style}`}
                        >
                          {itemBadge.label}
                        </span>
                        <h3 className="font-semibold text-white group-hover:text-cyan-300">
                          {project.title}
                        </h3>
                      </div>

                      <p className="mt-1.5 font-mono text-xs text-cyan-300/90">
                        {project.stack.slice(0, 4).join(' · ')}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-zinc-500">
                        {project.period}
                      </p>
                    </div>

                    {/* Right subtle thumbnail */}
                    {project.image && (
                      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-44 overflow-hidden sm:block">
                        <img
                          src={project.image}
                          alt=""
                          className={`h-full w-full object-cover transition-opacity [mask-image:linear-gradient(to_right,transparent,black_50%)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_50%)] ${
                            isSelected ? 'opacity-75' : 'opacity-45 group-hover:opacity-75'
                          }`}
                        />
                      </div>
                    )}
                  </button>
                )
              })
            )}
          </div>
        </section>
      </div>

      {/* osu!lazer Bottom Action Bar */}
      <footer className="sticky bottom-0 z-30 flex items-center justify-between border-t border-white/10 bg-zinc-950/90 px-4 py-2.5 backdrop-blur-md sm:px-6">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg bg-pink-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-pink-500"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={handleRandom}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900 px-4 py-2 text-xs font-semibold text-cyan-300 transition hover:border-cyan-400/50 hover:bg-zinc-800"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>Random</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenProfile}
          className="inline-flex items-center gap-2 rounded-lg border border-amber-400/30 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20"
        >
          <User className="h-3.5 w-3.5" />
          <span>Profile (Exp &amp; Skills)</span>
        </button>
      </footer>
    </div>
  )
}
