import { useState } from 'react'
import HomeView from './components/HomeView'
import ProfileModal from './components/ProfileModal'
import TopBar from './components/TopBar'
import TrackSelectView from './components/TrackSelectView'

export default function App() {
  const [view, setView] = useState('home')
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <TopBar
        view={view}
        onNavigate={setView}
        onOpenProfile={() => setProfileOpen(true)}
      />

      {view === 'home' ? (
        <HomeView
          onOpenTracks={() => setView('tracks')}
          onOpenProfile={() => setProfileOpen(true)}
        />
      ) : (
        <TrackSelectView
          onBack={() => setView('home')}
          onOpenProfile={() => setProfileOpen(true)}
        />
      )}

      <ProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />
    </div>
  )
}
