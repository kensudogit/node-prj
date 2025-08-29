import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Mic,
  Music,
  Heart,
  TrendingUp,
  Users,
  Play,
  Plus,
  Clock,
  Award
} from 'lucide-react'
import { useKaraokeStore } from '../store/karaokeStore'
import { Song } from '../store/karaokeStore'
import './Home.css'

const Home = () => {
  const { currentUser } = useKaraokeStore()
  const [recentSongs, setRecentSongs] = useState<Song[]>([])
  const [trendingSongs, setTrendingSongs] = useState<Song[]>([])

  // サンプルデータ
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
        audioUrl: '',
        lyrics: [],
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
        audioUrl: '',
        lyrics: [],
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
        audioUrl: '',
        lyrics: [],
        bpm: 120
      }
    ]

    setRecentSongs(sampleSongs)
    setTrendingSongs(sampleSongs.reverse())
  }, [])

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

  return (
    <motion.div 
      className="home"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="home-container">
        {/* Hero Section */}
        <motion.section 
          className="hero-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="hero-content">
            <h1 className="hero-title">
              最高のカラオケ体験を
              <span className="gradient-text">あなたの手元に</span>
            </h1>
            <p className="hero-subtitle">
              プロ品質の音声、美しい歌詞表示、リアルタイム歌唱で
              新しいカラオケの世界を体験してください
            </p>
            <div className="hero-actions">
              <motion.button 
                className="hero-button primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mic size={20} />
                今すぐ歌唱開始
              </motion.button>
              <motion.button 
                className="hero-button secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Music size={20} />
                楽曲を探す
              </motion.button>
            </div>
          </div>
          <div className="hero-visual">
            <motion.div 
              className="hero-image"
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 2, -2, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Mic size={120} />
            </motion.div>
          </div>
        </motion.section>

        {/* Quick Stats */}
        {currentUser && (
          <motion.section 
            className="stats-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="section-title">あなたの歌唱統計</h2>
            <div className="stats-grid">
              <motion.div 
                className="stat-card"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="stat-icon">
                  <Mic size={24} />
                </div>
                <div className="stat-content">
                  <h3 className="stat-value">{currentUser.stats.songsSung}</h3>
                  <p className="stat-label">歌唱曲数</p>
                </div>
              </motion.div>

              <motion.div 
                className="stat-card"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="stat-icon">
                  <Clock size={24} />
                </div>
                <div className="stat-content">
                  <h3 className="stat-value">{Math.round(currentUser.stats.totalTime / 60)}</h3>
                  <p className="stat-label">総歌唱時間（分）</p>
                </div>
              </motion.div>

              <motion.div 
                className="stat-card"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="stat-icon">
                  <Award size={24} />
                </div>
                <div className="stat-content">
                  <h3 className="stat-value">{currentUser.stats.averageScore}</h3>
                  <p className="stat-label">平均スコア</p>
                </div>
              </motion.div>
            </div>
          </motion.section>
        )}

        {/* Recent Songs */}
        <motion.section 
          className="recent-songs-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="section-header">
            <h2 className="section-title">最近歌唱した楽曲</h2>
            <button className="view-all-button">
              すべて表示
              <Play size={16} />
            </button>
          </div>
          <div className="songs-grid">
            {recentSongs.map((song, index) => (
              <motion.div 
                key={song.id}
                className="song-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="song-thumbnail">
                  <img src={song.thumbnail} alt={song.title} />
                  <div className="song-overlay">
                    <button className="play-button">
                      <Play size={20} />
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
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Trending Songs */}
        <motion.section 
          className="trending-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="section-header">
            <h2 className="section-title">
              <TrendingUp size={24} />
              トレンド楽曲
            </h2>
            <button className="view-all-button">
              すべて表示
              <TrendingUp size={16} />
            </button>
          </div>
          <div className="trending-songs">
            {trendingSongs.map((song, index) => (
              <motion.div 
                key={song.id}
                className="trending-song-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
                whileHover={{ x: 10 }}
              >
                <div className="trending-rank">
                  <span className="rank-number">{index + 1}</span>
                  <TrendingUp size={16} />
                </div>
                <img src={song.thumbnail} alt={song.title} className="trending-thumbnail" />
                <div className="trending-info">
                  <h4 className="trending-title">{song.title}</h4>
                  <p className="trending-artist">{song.artist}</p>
                </div>
                <div className="trending-actions">
                  <button className="trending-play-button">
                    <Play size={16} />
                  </button>
                  <button className="trending-heart-button">
                    <Heart size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Quick Actions */}
        <motion.section 
          className="quick-actions-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="section-title">クイックアクション</h2>
          <div className="quick-actions-grid">
            <motion.div 
              className="quick-action-card"
              whileHover={{ scale: 1.05, y: -10 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="action-icon">
                <Mic size={32} />
              </div>
              <h3>カラオケルーム作成</h3>
              <p>友達と一緒に歌唱</p>
            </motion.div>

            <motion.div 
              className="quick-action-card"
              whileHover={{ scale: 1.05, y: -10 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="action-icon">
                <Plus size={32} />
              </div>
              <h3>プレイリスト作成</h3>
              <p>お気に入り楽曲を整理</p>
            </motion.div>

            <motion.div 
              className="quick-action-card"
              whileHover={{ scale: 1.05, y: -10 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="action-icon">
                <Users size={32} />
              </div>
              <h3>コミュニティ参加</h3>
              <p>他のユーザーと交流</p>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  )
}

export default Home
