import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Home, 
  Search, 
  Music, 
  Mic, 
  Heart, 
  Clock, 
  Star, 
  TrendingUp,
  Users,
  Settings,
  HelpCircle
} from 'lucide-react'
import { useKaraokeStore } from '../store/karaokeStore'
import './Sidebar.css'

const Sidebar = () => {
  const location = useLocation()
  const { currentUser, userPlaylists } = useKaraokeStore()

  const isActive = (path: string) => location.pathname === path

  const menuItems = [
    { path: '/', icon: Home, label: 'ホーム', description: 'メインダッシュボード' },
    { path: '/songs', icon: Search, label: '楽曲検索', description: '楽曲を検索・発見' },
    { path: '/karaoke', icon: Mic, label: 'カラオケルーム', description: 'リアルタイム歌唱' },
    { path: '/playlist', icon: Music, label: 'プレイリスト', description: 'お気に入り楽曲' },
    { path: '/favorites', icon: Heart, label: 'お気に入り', description: 'お気に入り楽曲' },
    { path: '/recent', icon: Clock, label: '最近再生', description: '最近聴いた楽曲' },
    { path: '/trending', icon: TrendingUp, label: 'トレンド', description: '人気の楽曲' },
    { path: '/community', icon: Users, label: 'コミュニティ', description: '他のユーザー' },
  ]

  const quickActions = [
    { icon: Mic, label: 'クイック歌唱', action: () => console.log('Quick Karaoke') },
    { icon: Music, label: 'ランダム再生', action: () => console.log('Random Play') },
    { icon: Star, label: 'おすすめ', action: () => console.log('Recommendations') },
  ]

  return (
    <motion.aside 
      className="sidebar"
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -300, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="sidebar-container">
        {/* User Profile Section */}
        {currentUser && (
          <motion.div 
            className="user-profile-section"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="user-info">
              <img 
                src={currentUser.avatar} 
                alt={currentUser.username}
                className="user-avatar-large"
              />
              <div className="user-details">
                <h3 className="username-large">{currentUser.username}</h3>
                <p className="user-stats">
                  {currentUser.stats.songsSung}曲歌唱 • {Math.round(currentUser.stats.totalTime / 60)}分
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Quick Actions */}
        <motion.div 
          className="quick-actions"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="section-title">クイックアクション</h3>
          <div className="quick-actions-grid">
            {quickActions.map((action, index) => (
              <motion.button
                key={action.label}
                className="quick-action-button"
                onClick={action.action}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
              >
                <action.icon size={20} />
                <span>{action.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Main Navigation */}
        <motion.nav 
          className="sidebar-nav"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="section-title">ナビゲーション</h3>
          <ul className="nav-list">
            {menuItems.map((item, index) => (
              <motion.li
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
              >
                <Link 
                  to={item.path} 
                  className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                >
                  <div className="nav-icon">
                    <item.icon size={20} />
                  </div>
                  <div className="nav-content">
                    <span className="nav-label">{item.label}</span>
                    <span className="nav-description">{item.description}</span>
                  </div>
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.nav>

        {/* User Playlists */}
        {userPlaylists.length > 0 && (
          <motion.div 
            className="user-playlists"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="section-title">マイプレイリスト</h3>
            <div className="playlist-list">
              {userPlaylists.slice(0, 5).map((playlist, index) => (
                <motion.div
                  key={playlist.id}
                  className="playlist-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  <Link to={`/playlist/${playlist.id}`} className="playlist-link">
                    <Music size={16} />
                    <span className="playlist-name">{playlist.name}</span>
                    <span className="playlist-count">{playlist.songs.length}曲</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Bottom Actions */}
        <motion.div 
          className="bottom-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Link to="/settings" className="bottom-action-link">
            <Settings size={18} />
            <span>設定</span>
          </Link>
          <Link to="/help" className="bottom-action-link">
            <HelpCircle size={18} />
            <span>ヘルプ</span>
          </Link>
        </motion.div>
      </div>
    </motion.aside>
  )
}

export default Sidebar
