import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Music, 
  Plus, 
  Play, 
  Trash2, 
  Edit3,
  Search,
  Clock
} from 'lucide-react'
import { useKaraokeStore } from '../store/karaokeStore'
import { Song, Playlist } from '../store/karaokeStore'
import './PlaylistManager.css'

const PlaylistManager = () => {
  const { userPlaylists, createPlaylist, deletePlaylist, addToPlaylist, removeFromPlaylist, setCurrentSong } = useKaraokeStore()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newPlaylistName, setNewPlaylistName] = useState('')
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterBy, setFilterBy] = useState('all')

  // サンプル楽曲データ
  const [availableSongs] = useState<Song[]>([
    {
      id: '1',
      title: '夜に駆ける',
      artist: 'YOASOBI',
      duration: 262,
      genre: 'J-POP',
      language: '日本語',
      difficulty: 'medium',
      thumbnail: 'https://via.placeholder.com/80x80/667eea/ffffff?text=YOASOBI',
      audioUrl: 'https://example.com/song1.mp3',
      lyrics: ['夜に駆ける', '君の声が', '心に響く'],
      bpm: 128
    },
    {
      id: '2',
      title: 'Pretender',
      artist: 'Official HIGE DANdism',
      duration: 305,
      genre: 'J-POP',
      language: '日本語',
      difficulty: 'hard',
      thumbnail: 'https://via.placeholder.com/80x80/764ba2/ffffff?text=HIGE',
      audioUrl: 'https://example.com/song2.mp3',
      lyrics: ['Pretender', '君の声が', '心に響く'],
      bpm: 135
    },
    {
      id: '3',
      title: 'Lemon',
      artist: '米津玄師',
      duration: 262,
      genre: 'J-POP',
      language: '日本語',
      difficulty: 'medium',
      thumbnail: 'https://via.placeholder.com/80x80/f093fb/ffffff?text=米津',
      audioUrl: 'https://example.com/song3.mp3',
      lyrics: ['Lemon', '君の声が', '心に響く'],
      bpm: 120
    }
  ])

  const handleCreatePlaylist = () => {
    if (newPlaylistName.trim()) {
      createPlaylist(newPlaylistName.trim())
      setNewPlaylistName('')
      setShowCreateForm(false)
    }
  }

  const handleDeletePlaylist = (playlistId: string) => {
    if (confirm('このプレイリストを削除しますか？')) {
      deletePlaylist(playlistId)
      if (selectedPlaylist?.id === playlistId) {
        setSelectedPlaylist(null)
      }
    }
  }

  const handleAddToPlaylist = (playlistId: string, song: Song) => {
    addToPlaylist(playlistId, song)
  }

  const handleRemoveFromPlaylist = (playlistId: string, songId: string) => {
    removeFromPlaylist(playlistId, songId)
  }

  const handlePlaySong = (song: Song) => {
    setCurrentSong(song)
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '#10b981'
      case 'medium': return '#f59e0b'
      case 'hard': return '#ef4444'
      default: return '#6b7280'
    }
  }

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '初級'
      case 'medium': return '中級'
      case 'hard': return '上級'
      default: return '不明'
    }
  }

  const filteredSongs = availableSongs.filter(song => {
    const matchesSearch = song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         song.artist.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterBy === 'all' || song.genre === filterBy || song.language === filterBy
    return matchesSearch && matchesFilter
  })

  const sortedPlaylists = [...userPlaylists].sort((a, b) => {
    return a.name.localeCompare(b.name)
  })

  return (
    <div className="playlist-manager">
      <div className="manager-container">
        {/* Header */}
        <motion.div 
          className="manager-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="manager-title">
            <Music size={32} />
            プレイリスト管理
          </h1>
          <p className="manager-subtitle">
            お気に入り楽曲を整理・管理しましょう
          </p>
        </motion.div>

        <div className="manager-content">
          {/* Playlists Panel */}
          <motion.div 
            className="playlists-panel"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="panel-header">
              <h3>マイプレイリスト</h3>
              <button 
                className="create-button"
                onClick={() => setShowCreateForm(true)}
              >
                <Plus size={18} />
                新規作成
              </button>
            </div>

            {/* Create Playlist Form */}
            <AnimatePresence>
              {showCreateForm && (
                <motion.div 
                  className="create-form"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <input
                    type="text"
                    placeholder="プレイリスト名を入力..."
                    value={newPlaylistName}
                    onChange={(e) => setNewPlaylistName(e.target.value)}
                    className="playlist-name-input"
                    onKeyPress={(e) => e.key === 'Enter' && handleCreatePlaylist()}
                  />
                  <div className="form-actions">
                    <button 
                      className="save-button"
                      onClick={handleCreatePlaylist}
                      disabled={!newPlaylistName.trim()}
                    >
                      作成
                    </button>
                    <button 
                      className="cancel-button"
                      onClick={() => {
                        setShowCreateForm(false)
                        setNewPlaylistName('')
                      }}
                    >
                      キャンセル
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Playlists List */}
            <div className="playlists-list">
              {sortedPlaylists.map((playlist) => (
                <motion.div
                  key={playlist.id}
                  className={`playlist-item ${selectedPlaylist?.id === playlist.id ? 'selected' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedPlaylist(playlist)}
                >
                  <div className="playlist-info">
                    <div className="playlist-icon">
                      <Music size={20} />
                    </div>
                    <div className="playlist-details">
                      <h4 className="playlist-name">{playlist.name}</h4>
                      <p className="playlist-stats">
                        {playlist.songs.length}曲 • 
                        {new Date(playlist.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="playlist-actions">
                    <button 
                      className="action-button edit"
                      onClick={(e) => {
                        e.stopPropagation()
                        // 編集機能
                      }}
                      title="編集"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button 
                      className="action-button delete"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeletePlaylist(playlist.id)
                      }}
                      title="削除"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
              
              {sortedPlaylists.length === 0 && (
                <div className="no-playlists">
                  <Music size={48} />
                  <p>プレイリストがありません</p>
                  <p>新しいプレイリストを作成しましょう</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Songs Panel */}
          <motion.div 
            className="songs-panel"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="panel-header">
              <h3>楽曲ライブラリ</h3>
              <div className="search-controls">
                <div className="search-bar">
                  <Search size={16} />
                  <input
                    type="text"
                    placeholder="楽曲を検索..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                  />
                </div>
                <select 
                  value={filterBy} 
                  onChange={(e) => setFilterBy(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">すべて</option>
                  <option value="J-POP">J-POP</option>
                  <option value="Pop">Pop</option>
                  <option value="日本語">日本語</option>
                  <option value="英語">英語</option>
                </select>
              </div>
            </div>

            <div className="songs-list">
              {filteredSongs.map((song) => (
                <motion.div
                  key={song.id}
                  className="song-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="song-thumbnail">
                    <img src={song.thumbnail} alt={song.title} />
                    <div className="song-overlay">
                      <button 
                        className="play-button"
                        onClick={() => handlePlaySong(song)}
                        title="再生"
                      >
                        <Play size={16} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="song-info">
                    <h4 className="song-title">{song.title}</h4>
                    <p className="song-artist">{song.artist}</p>
                    <div className="song-meta">
                      <span className="song-duration">
                        <Clock size={14} />
                        {formatDuration(song.duration)}
                      </span>
                      <span 
                        className="song-difficulty"
                        style={{ color: getDifficultyColor(song.difficulty) }}
                      >
                        {getDifficultyText(song.difficulty)}
                      </span>
                      <span className="song-bpm">{song.bpm} BPM</span>
                    </div>
                  </div>
                  
                  <div className="song-actions">
                    {selectedPlaylist && (
                      <button 
                        className="action-button add"
                        onClick={() => handleAddToPlaylist(selectedPlaylist.id, song)}
                        title="プレイリストに追加"
                      >
                        <Plus size={16} />
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
              
              {filteredSongs.length === 0 && (
                <div className="no-songs">
                  <Search size={48} />
                  <p>楽曲が見つかりません</p>
                  <p>検索条件を変更してみてください</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Selected Playlist Details */}
          {selectedPlaylist && (
            <motion.div 
              className="playlist-details-panel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="panel-header">
                <h3>{selectedPlaylist.name}</h3>
                <span className="song-count">{selectedPlaylist.songs.length}曲</span>
              </div>
              
              <div className="playlist-songs">
                {selectedPlaylist.songs.map((song, index) => (
                  <motion.div
                    key={`${selectedPlaylist.id}-${song.id}`}
                    className="playlist-song-item"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className="song-thumbnail-small">
                      <img src={song.thumbnail} alt={song.title} />
                    </div>
                    
                    <div className="song-info-compact">
                      <h4 className="song-title-compact">{song.title}</h4>
                      <p className="song-artist-compact">{song.artist}</p>
                      <span className="song-duration-compact">
                        {formatDuration(song.duration)}
                      </span>
                    </div>
                    
                    <div className="song-actions-compact">
                      <button 
                        className="action-button play"
                        onClick={() => handlePlaySong(song)}
                        title="再生"
                      >
                        <Play size={16} />
                      </button>
                      <button 
                        className="action-button remove"
                        onClick={() => handleRemoveFromPlaylist(selectedPlaylist.id, song.id)}
                        title="削除"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </motion.div>
                ))}
                
                {selectedPlaylist.songs.length === 0 && (
                  <div className="empty-playlist">
                    <Music size={48} />
                    <p>楽曲がありません</p>
                    <p>楽曲ライブラリから楽曲を追加しましょう</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PlaylistManager
