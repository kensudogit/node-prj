import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, 
  Filter, 
  Heart, 
  Plus,
  Music,
  Mic
} from 'lucide-react'
import { useKaraokeStore } from '../store/karaokeStore'
import { Song } from '../store/karaokeStore'
import './SongSelector.css'

const SongSelector = () => {
  const { setCurrentSong, addToPlaylist } = useKaraokeStore()
  const [songs, setSongs] = useState<Song[]>([])
  const [filteredSongs, setFilteredSongs] = useState<Song[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const [selectedLanguage, setSelectedLanguage] = useState('all')
  const [sortBy, setSortBy] = useState('title')
  const [showFilters, setShowFilters] = useState(false)

  // サンプル楽曲データ
  useEffect(() => {
    const sampleSongs: Song[] = [
      {
        id: '1',
        title: '夜に駆ける',
        artist: 'YOASOBI',
        duration: 262,
        genre: 'J-POP',
        language: '日本語',
        difficulty: 'medium',
        thumbnail: 'https://via.placeholder.com/120x120/667eea/ffffff?text=YOASOBI',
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
        thumbnail: 'https://via.placeholder.com/120x120/764ba2/ffffff?text=HIGE',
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
        thumbnail: 'https://via.placeholder.com/120x120/f093fb/ffffff?text=米津',
        audioUrl: 'https://example.com/song3.mp3',
        lyrics: ['Lemon', '君の声が', '心に響く'],
        bpm: 120
      },
      {
        id: '4',
        title: 'Uptown Funk',
        artist: 'Mark Ronson ft. Bruno Mars',
        duration: 270,
        genre: 'Pop',
        language: '英語',
        difficulty: 'easy',
        thumbnail: 'https://via.placeholder.com/120x120/ff6b6b/ffffff?text=Uptown',
        audioUrl: 'https://example.com/song4.mp3',
        lyrics: ['Uptown Funk', 'You up for this?', 'We gon\' funk'],
        bpm: 115
      },
      {
        id: '5',
        title: 'Shape of You',
        artist: 'Ed Sheeran',
        duration: 233,
        genre: 'Pop',
        language: '英語',
        difficulty: 'medium',
        thumbnail: 'https://via.placeholder.com/120x120/4ecdc4/ffffff?text=Shape',
        audioUrl: 'https://example.com/song5.mp3',
        lyrics: ['Shape of You', 'The club isn\'t', 'The best place'],
        bpm: 96
      }
    ]
    setSongs(sampleSongs)
    setFilteredSongs(sampleSongs)
  }, [])

  // フィルタリングとソート
  useEffect(() => {
    let filtered = songs.filter(song => {
      const matchesSearch = song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           song.artist.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesGenre = selectedGenre === 'all' || song.genre === selectedGenre
      const matchesDifficulty = selectedDifficulty === 'all' || song.difficulty === selectedDifficulty
      const matchesLanguage = selectedLanguage === 'all' || song.language === selectedLanguage
      
      return matchesSearch && matchesGenre && matchesDifficulty && matchesLanguage
    })

    // ソート
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title)
        case 'artist':
          return a.artist.localeCompare(b.artist)
        case 'duration':
          return a.duration - b.duration
        case 'difficulty':
          const difficultyOrder = { easy: 1, medium: 2, hard: 3 }
          return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]
        case 'bpm':
          return a.bpm - b.bpm
        default:
          return 0
      }
    })

    setFilteredSongs(filtered)
  }, [songs, searchQuery, selectedGenre, selectedDifficulty, selectedLanguage, sortBy])

  const handleSongSelect = (song: Song) => {
    setCurrentSong(song)
  }

  const handleAddToPlaylist = (song: Song) => {
    // デフォルトプレイリストに追加
    addToPlaylist('default', song)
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

  const genres = ['all', 'J-POP', 'Pop', 'Rock', 'Hip-Hop', 'Jazz', 'Classical']
  const difficulties = ['all', 'easy', 'medium', 'hard']
  const languages = ['all', '日本語', '英語', '韓国語', '中国語']
  const sortOptions = [
    { value: 'title', label: 'タイトル順' },
    { value: 'artist', label: 'アーティスト順' },
    { value: 'duration', label: '時間順' },
    { value: 'difficulty', label: '難易度順' },
    { value: 'bpm', label: 'BPM順' }
  ]

  return (
    <motion.div 
      className="song-selector"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="selector-header">
        <h2 className="selector-title">
          <Music size={28} />
          楽曲選択
        </h2>
        <p className="selector-subtitle">
          お気に入りの楽曲を見つけて歌唱を開始しましょう
        </p>
      </div>

      {/* Search and Filters */}
      <div className="search-filters">
        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="楽曲名、アーティスト名で検索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filters-section">
          <button
            className="filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={18} />
            フィルター
            {showFilters ? ' ▼' : ' ▶'}
          </button>

          <AnimatePresence>
            {showFilters && (
              <motion.div 
                className="filters-panel"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="filter-group">
                  <label>ジャンル</label>
                  <select 
                    value={selectedGenre} 
                    onChange={(e) => setSelectedGenre(e.target.value)}
                    className="filter-select"
                  >
                    {genres.map(genre => (
                      <option key={genre} value={genre}>
                        {genre === 'all' ? 'すべて' : genre}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label>難易度</label>
                  <select 
                    value={selectedDifficulty} 
                    onChange={(e) => setSelectedDifficulty(e.target.value)}
                    className="filter-select"
                  >
                    {difficulties.map(difficulty => (
                      <option key={difficulty} value={difficulty}>
                        {difficulty === 'all' ? 'すべて' : getDifficultyText(difficulty)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label>言語</label>
                  <select 
                    value={selectedLanguage} 
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="filter-select"
                  >
                    {languages.map(language => (
                      <option key={language} value={language}>
                        {language === 'all' ? 'すべて' : language}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label>並び順</label>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    className="filter-select"
                  >
                    {sortOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Results Count */}
      <div className="results-info">
        <span className="results-count">
          {filteredSongs.length}曲が見つかりました
        </span>
      </div>

      {/* Songs Grid */}
      <div className="songs-grid">
        <AnimatePresence>
          {filteredSongs.map((song, index) => (
            <motion.div
              key={song.id}
              className="song-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="song-thumbnail">
                <img src={song.thumbnail} alt={song.title} />
                <div className="song-overlay">
                  <button 
                    className="play-button"
                    onClick={() => handleSongSelect(song)}
                    title="歌唱開始"
                  >
                    <Mic size={20} />
                  </button>
                </div>
              </div>

              <div className="song-info">
                <h3 className="song-title">{song.title}</h3>
                <p className="song-artist">{song.artist}</p>
                
                <div className="song-meta">
                  <span className="song-duration">{formatDuration(song.duration)}</span>
                  <span 
                    className="song-difficulty"
                    style={{ color: getDifficultyColor(song.difficulty) }}
                  >
                    {getDifficultyText(song.difficulty)}
                  </span>
                  <span className="song-bpm">{song.bpm} BPM</span>
                </div>

                <div className="song-tags">
                  <span className="song-genre">{song.genre}</span>
                  <span className="song-language">{song.language}</span>
                </div>
              </div>

              <div className="song-actions">
                <button 
                  className="action-button favorite"
                  onClick={() => handleAddToPlaylist(song)}
                  title="プレイリストに追加"
                >
                  <Heart size={16} />
                </button>
                <button 
                  className="action-button add"
                  onClick={() => handleAddToPlaylist(song)}
                  title="プレイリストに追加"
                >
                  <Plus size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredSongs.length === 0 && (
        <div className="no-results">
          <Search size={48} />
          <h3>楽曲が見つかりません</h3>
          <p>検索条件を変更してみてください</p>
        </div>
      )}
    </motion.div>
  )
}

export default SongSelector
