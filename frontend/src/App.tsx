import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from 'react-query'
import { Toaster } from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'
import './App.css'

// Components
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import AudioPlayer from './components/AudioPlayer'
import LyricsDisplay from './components/LyricsDisplay'
import Home from './pages/Home'
import SongList from './pages/SongList'
import KaraokeRoom from './pages/KaraokeRoom'
import Playlist from './pages/Playlist'
import Profile from './pages/Profile'

// Store
import { useKaraokeStore } from './store/karaokeStore'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

function App() {
  const { isSidebarOpen, currentSong } = useKaraokeStore()

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="App">
          <Header />
          <div className="App-container">
            <AnimatePresence mode="wait">
              {isSidebarOpen && (
                <motion.div
                  initial={{ x: -300, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -300, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <Sidebar />
                </motion.div>
              )}
            </AnimatePresence>
            
            <main className={`App-main ${isSidebarOpen ? 'sidebar-open' : ''}`}>
              <AnimatePresence mode="wait">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/songs" element={<SongList />} />
                  <Route path="/karaoke/:roomId" element={<KaraokeRoom />} />
                  <Route path="/playlist" element={<Playlist />} />
                  <Route path="/profile" element={<Profile />} />
                </Routes>
              </AnimatePresence>
            </main>

            {/* Lyrics Display Panel */}
            {currentSong && (
              <motion.aside 
                className="lyrics-panel"
                initial={{ x: 400, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 400, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <LyricsDisplay />
              </motion.aside>
            )}
          </div>
          
          {/* Audio Player */}
          <AudioPlayer />
          
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
                borderRadius: '12px',
                padding: '16px',
              },
            }}
          />
        </div>
      </Router>
    </QueryClientProvider>
  )
}

export default App
