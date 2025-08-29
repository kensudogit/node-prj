import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Menu, 
  Search, 
  Mic, 
  Music, 
  User, 
  Settings, 
  Sun, 
  Moon, 
  Monitor 
} from 'lucide-react'
import { useKaraokeStore } from '../store/karaokeStore'
import toast from 'react-hot-toast'
import './Header.css'

const Header = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const location = useLocation()
  const { 
    toggleSidebar, 
    currentTheme, 
    setTheme, 
    currentUser, 
    isAuthenticated 
  } = useKaraokeStore()

  const handleThemeChange = (theme: 'light' | 'dark' | 'auto') => {
    setTheme(theme)
    toast.success(`テーマを${theme === 'light' ? 'ライト' : theme === 'dark' ? 'ダーク' : 'オート'}に変更しました`)
  }

  const isActive = (path: string) => location.pathname === path

  return (
    <motion.header 
      className="header"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="header-container">
        <div className="header-left">
          <button 
            className="menu-button"
            onClick={toggleSidebar}
            aria-label="メニューを開く"
          >
            <Menu size={24} />
          </button>
          
          <Link to="/" className="logo">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="logo-icon"
            >
              <Mic size={32} />
            </motion.div>
            <span className="logo-text">KaraokePro</span>
          </Link>
        </div>

        <nav className="header-nav">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            <Music size={20} />
            <span>ホーム</span>
          </Link>
          
          <Link 
            to="/songs" 
            className={`nav-link ${isActive('/songs') ? 'active' : ''}`}
          >
            <Search size={20} />
            <span>楽曲検索</span>
          </Link>
          
          <Link 
            to="/playlist" 
            className={`nav-link ${isActive('/playlist') ? 'active' : ''}`}
          >
            <Music size={20} />
            <span>プレイリスト</span>
          </Link>
        </nav>

        <div className="header-right">
          <div className="theme-selector">
            <button
              className={`theme-button ${currentTheme === 'light' ? 'active' : ''}`}
              onClick={() => handleThemeChange('light')}
              aria-label="ライトテーマ"
            >
              <Sun size={18} />
            </button>
            
            <button
              className={`theme-button ${currentTheme === 'dark' ? 'active' : ''}`}
              onClick={() => handleThemeChange('dark')}
              aria-label="ダークテーマ"
            >
              <Moon size={18} />
            </button>
            
            <button
              className={`theme-button ${currentTheme === 'auto' ? 'active' : ''}`}
              onClick={() => handleThemeChange('auto')}
              aria-label="オートテーマ"
            >
              <Monitor size={18} />
            </button>
          </div>

          <div className="user-section">
            {isAuthenticated && currentUser ? (
              <div className="user-profile">
                <button
                  className="profile-button"
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  aria-label="プロフィール"
                >
                  <img 
                    src={currentUser.avatar} 
                    alt={currentUser.username}
                    className="user-avatar"
                  />
                  <span className="username">{currentUser.username}</span>
                </button>
                
                {isProfileOpen && (
                  <motion.div
                    className="profile-dropdown"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link to="/profile" className="dropdown-item">
                      <User size={16} />
                      プロフィール
                    </Link>
                    <Link to="/settings" className="dropdown-item">
                      <Settings size={16} />
                      設定
                    </Link>
                    <button className="dropdown-item logout-button">
                      <User size={16} />
                      ログアウト
                    </button>
                  </motion.div>
                )}
              </div>
            ) : (
              <Link to="/login" className="login-button">
                <User size={18} />
                ログイン
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.header>
  )
}

export default Header
