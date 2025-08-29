import { motion } from 'framer-motion'
import { User } from 'lucide-react'
import './PageStyles.css'

const Profile = () => {
  return (
    <motion.div 
      className="profile-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="page-container">
        <div className="page-header">
          <h1 className="page-title">
            <User size={32} />
            プロフィール
          </h1>
          <p className="page-subtitle">
            あなたの歌唱履歴と設定を管理しましょう
          </p>
        </div>

        <div className="coming-soon">
          <div className="coming-soon-content">
            <User size={64} className="coming-soon-icon" />
            <h2>プロフィール機能</h2>
            <p>現在開発中です。近日公開予定！</p>
            <div className="features-preview">
              <div className="feature-item">
                <h3>📊 歌唱統計</h3>
                <p>歌唱回数、時間、スコアの詳細分析</p>
              </div>
              <div className="feature-item">
                <h3>🏆 アチーブメント</h3>
                <p>歌唱実績に応じたバッジ・称号</p>
              </div>
              <div className="feature-item">
                <h3>⚙️ 設定管理</h3>
                <p>音声、表示、通知のカスタマイズ</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Profile
