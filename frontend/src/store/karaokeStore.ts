import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Song {
  id: string
  title: string
  artist: string
  duration: number
  genre: string
  language: string
  difficulty: 'easy' | 'medium' | 'hard'
  thumbnail: string
  audioUrl: string
  lyrics: string[]
  bpm: number
}

export interface Playlist {
  id: string
  name: string
  songs: Song[]
  createdAt: Date
  updatedAt: Date
}

export interface KaraokeRoom {
  id: string
  name: string
  currentSong: Song | null
  queue: Song[]
  participants: string[]
  isPlaying: boolean
  currentTime: number
  volume: number
}

export interface User {
  id: string
  username: string
  avatar: string
  favoriteSongs: string[]
  playlists: Playlist[]
  stats: {
    songsSung: number
    totalTime: number
    averageScore: number
  }
}

interface KaraokeState {
  // UI State
  isSidebarOpen: boolean
  currentTheme: 'light' | 'dark' | 'auto'
  
  // User State
  currentUser: User | null
  isAuthenticated: boolean
  
  // Music State
  currentSong: Song | null
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  isMuted: boolean
  
  // Room State
  currentRoom: KaraokeRoom | null
  
  // Playlist State
  currentPlaylist: Playlist | null
  userPlaylists: Playlist[]
  
  // Search State
  searchQuery: string
  searchResults: Song[]
  
  // Actions
  toggleSidebar: () => void
  setTheme: (theme: 'light' | 'dark' | 'auto') => void
  setCurrentSong: (song: Song | null) => void
  togglePlay: () => void
  setCurrentTime: (time: number) => void
  setVolume: (volume: number) => void
  toggleMute: () => void
  setSearchQuery: (query: string) => void
  setSearchResults: (results: Song[]) => void
  addToPlaylist: (playlistId: string, song: Song) => void
  removeFromPlaylist: (playlistId: string, songId: string) => void
  createPlaylist: (name: string) => void
  deletePlaylist: (playlistId: string) => void
  joinRoom: (room: KaraokeRoom) => void
  leaveRoom: () => void
  addToQueue: (song: Song) => void
  removeFromQueue: (songId: string) => void
}

export const useKaraokeStore = create<KaraokeState>()(
  persist(
    (set) => ({
      // Initial State
      isSidebarOpen: false,
      currentTheme: 'dark',
      currentUser: null,
      isAuthenticated: false,
      currentSong: null,
      isPlaying: false,
      currentTime: 0,
      duration: 0,
      volume: 0.7,
      isMuted: false,
      currentRoom: null,
      currentPlaylist: null,
      userPlaylists: [],
      searchQuery: '',
      searchResults: [],

      // Actions
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      
      setTheme: (theme) => set({ currentTheme: theme }),
      
      setCurrentSong: (song) => set({ 
        currentSong: song,
        duration: song?.duration || 0,
        currentTime: 0
      }),
      
      togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
      
      setCurrentTime: (time) => set({ currentTime: time }),
      
      setVolume: (volume) => set({ volume }),
      
      toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
      
      setSearchQuery: (query) => set({ searchQuery: query }),
      
      setSearchResults: (results) => set({ searchResults: results }),
      
      addToPlaylist: (playlistId, song) => set((state) => ({
        userPlaylists: state.userPlaylists.map(playlist =>
          playlist.id === playlistId
            ? { ...playlist, songs: [...playlist.songs, song] }
            : playlist
        )
      })),
      
      removeFromPlaylist: (playlistId, songId) => set((state) => ({
        userPlaylists: state.userPlaylists.map(playlist =>
          playlist.id === playlistId
            ? { ...playlist, songs: playlist.songs.filter(s => s.id !== songId) }
            : playlist
        )
      })),
      
      createPlaylist: (name) => set((state) => ({
        userPlaylists: [
          ...state.userPlaylists,
          {
            id: Date.now().toString(),
            name,
            songs: [],
            createdAt: new Date(),
            updatedAt: new Date()
          }
        ]
      })),
      
      deletePlaylist: (playlistId) => set((state) => ({
        userPlaylists: state.userPlaylists.filter(p => p.id !== playlistId)
      })),
      
      joinRoom: (room) => set({ currentRoom: room }),
      
      leaveRoom: () => set({ currentRoom: null }),
      
      addToQueue: (song) => set((state) => ({
        currentRoom: state.currentRoom
          ? { ...state.currentRoom, queue: [...state.currentRoom.queue, song] }
          : null
      })),
      
      removeFromQueue: (songId) => set((state) => ({
        currentRoom: state.currentRoom
          ? { 
              ...state.currentRoom, 
              queue: state.currentRoom.queue.filter(s => s.id !== songId) 
            }
          : null
      })),
    }),
    {
      name: 'karaoke-storage',
      partialize: (state) => ({
        currentTheme: state.currentTheme,
        volume: state.volume,
        userPlaylists: state.userPlaylists,
      }),
    }
  )
)
