import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Mic, 
  Users, 
  Music, 
  Play, 
  Pause, 
  SkipForward, 
  Settings,
  MessageCircle,
  Crown,
  Star,
  Heart
} from 'lucide-react'
import { useKaraokeStore } from '../store/karaokeStore'
import { KaraokeRoom as RoomType } from '../store/karaokeStore'
import './KaraokeRoom.css'

interface Participant {
  id: string
  username: string
  avatar: string
  isHost: boolean
  isCurrentSinger: boolean
  score: number
  status: 'waiting' | 'singing' | 'finished'
}

interface ChatMessage {
  id: string
  username: string
  message: string
  timestamp: Date
  type: 'normal' | 'system' | 'cheer'
}

const KaraokeRoom = () => {
  const { currentSong, currentTime, isPlaying } = useKaraokeStore()
  const [room, setRoom] = useState<RoomType | null>(null)
  const [participants, setParticipants] = useState<Participant[]>([])
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [showSettings, setShowSettings] = useState(false)
  const [roomSettings, setRoomSettings] = useState({
    maxParticipants: 10,
    allowChat: true,
    showScores: true,
    autoNext: true
  })
  
  const chatContainerRef = useRef<HTMLDivElement>(null)

  // サンプルデータの初期化
  useEffect(() => {
    const sampleRoom: RoomType = {
      id: 'room-1',
      name: '楽しいカラオケルーム',
      currentSong: currentSong,
      queue: [],
      participants: ['user1', 'user2', 'user3'],
      isPlaying: false,
      currentTime: 0,
      volume: 0.7
    }
    setRoom(sampleRoom)

    const sampleParticipants: Participant[] = [
      {
        id: 'user1',
        username: 'カラオケマスター',
        avatar: 'https://via.placeholder.com/40x40/667eea/ffffff?text=KM',
        isHost: true,
        isCurrentSinger: true,
        score: 95,
        status: 'singing'
      },
      {
        id: 'user2',
        username: '歌姫',
        avatar: 'https://via.placeholder.com/40x40/764ba2/ffffff?text=歌',
        isHost: false,
        isCurrentSinger: false,
        score: 88,
        status: 'waiting'
      },
      {
        id: 'user3',
        username: '音楽愛好家',
        avatar: 'https://via.placeholder.com/40x40/f093fb/ffffff?text=音',
        isHost: false,
        isCurrentSinger: false,
        score: 92,
        status: 'waiting'
      }
    ]
    setParticipants(sampleParticipants)

    const sampleChat: ChatMessage[] = [
      {
        id: '1',
        username: 'システム',
        message: 'カラオケルームにようこそ！',
        timestamp: new Date(),
        type: 'system'
      },
      {
        id: '2',
        username: 'カラオケマスター',
        message: 'みんなで楽しく歌いましょう！',
        timestamp: new Date(),
        type: 'normal'
      }
    ]
    setChatMessages(sampleChat)
  }, [currentSong])

  // チャットの自動スクロール
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }, [chatMessages])

  const handleSendMessage = () => {
    if (newMessage.trim() && roomSettings.allowChat) {
      const message: ChatMessage = {
        id: Date.now().toString(),
        username: 'あなた',
        message: newMessage.trim(),
        timestamp: new Date(),
        type: 'normal'
      }
      setChatMessages(prev => [...prev, message])
      setNewMessage('')
    }
  }

  const handleCheer = () => {
    const cheerMessage: ChatMessage = {
      id: Date.now().toString(),
      username: 'あなた',
      message: '🎉 素晴らしい歌唱でした！',
      timestamp: new Date(),
      type: 'cheer'
    }
    setChatMessages(prev => [...prev, cheerMessage])
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'singing': return '#667eea'
      case 'waiting': return '#f59e0b'
      case 'finished': return '#10b981'
      default: return '#6b7280'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'singing': return '歌唱中'
      case 'waiting': return '待機中'
      case 'finished': return '完了'
      default: return '不明'
    }
  }

  if (!room) {
    return (
      <div className="karaoke-room-loading">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Music size={48} />
        </motion.div>
        <p>カラオケルームを読み込み中...</p>
      </div>
    )
  }

  return (
    <div className="karaoke-room">
      <div className="room-container">
        {/* Room Header */}
        <motion.div 
          className="room-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="room-info">
            <h1 className="room-title">
              <Mic size={28} />
              {room.name}
            </h1>
            <div className="room-stats">
              <span className="participant-count">
                <Users size={16} />
                {participants.length}人参加中
              </span>
              <span className="room-status">
                {isPlaying ? '歌唱中' : '待機中'}
              </span>
            </div>
          </div>
          
          <div className="room-controls">
            <button 
              className="control-button"
              onClick={() => setShowSettings(!showSettings)}
              title="ルーム設定"
            >
              <Settings size={20} />
            </button>
          </div>
        </motion.div>

        <div className="room-content">
          {/* Main Stage */}
          <motion.div 
            className="main-stage"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="current-singer">
              <div className="singer-avatar">
                {participants.find(p => p.isCurrentSinger)?.avatar && (
                  <img 
                    src={participants.find(p => p.isCurrentSinger)?.avatar} 
                    alt="Current Singer"
                  />
                )}
                <div className="singer-badge">
                  <Crown size={16} />
                </div>
              </div>
              <div className="singer-info">
                <h3 className="singer-name">
                  {participants.find(p => p.isCurrentSinger)?.username || '待機中'}
                </h3>
                <p className="song-info">
                  {currentSong ? `${currentSong.title} - ${currentSong.artist}` : '楽曲が選択されていません'}
                </p>
              </div>
            </div>

            {currentSong && (
              <div className="song-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${(currentTime / currentSong.duration) * 100}%` }}
                  />
                </div>
                <div className="time-display">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(currentSong.duration)}</span>
                </div>
              </div>
            )}

            <div className="stage-controls">
              <button className="stage-button play-pause">
                {isPlaying ? <Pause size={24} /> : <Play size={24} />}
              </button>
              <button className="stage-button next">
                <SkipForward size={24} />
              </button>
            </div>
          </motion.div>

          {/* Participants Panel */}
          <motion.div 
            className="participants-panel"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="panel-title">
              <Users size={20} />
              参加者
            </h3>
            
            <div className="participants-list">
              {participants.map((participant, index) => (
                <motion.div
                  key={participant.id}
                  className={`participant-item ${participant.isCurrentSinger ? 'current-singer' : ''}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="participant-avatar">
                    <img src={participant.avatar} alt={participant.username} />
                    {participant.isHost && (
                      <div className="host-badge">
                        <Crown size={12} />
                      </div>
                    )}
                  </div>
                  
                  <div className="participant-details">
                    <span className="participant-name">{participant.username}</span>
                    <span 
                      className="participant-status"
                      style={{ color: getStatusColor(participant.status) }}
                    >
                      {getStatusText(participant.status)}
                    </span>
                  </div>
                  
                  {roomSettings.showScores && (
                    <div className="participant-score">
                      <Star size={14} />
                      <span>{participant.score}</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Chat Panel */}
          <motion.div 
            className="chat-panel"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="panel-title">
              <MessageCircle size={20} />
              チャット
            </h3>
            
            <div className="chat-messages" ref={chatContainerRef}>
              {chatMessages.map((message) => (
                <div 
                  key={message.id} 
                  className={`chat-message ${message.type}`}
                >
                  <div className="message-header">
                    <span className="message-username">{message.username}</span>
                    <span className="message-time">
                      {message.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="message-content">{message.message}</div>
                </div>
              ))}
            </div>
            
            <div className="chat-input">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="メッセージを入力..."
                disabled={!roomSettings.allowChat}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button 
                className="send-button"
                onClick={handleSendMessage}
                disabled={!roomSettings.allowChat || !newMessage.trim()}
              >
                送信
              </button>
              <button 
                className="cheer-button"
                onClick={handleCheer}
                title="応援メッセージ"
              >
                <Heart size={16} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Settings Panel */}
        <AnimatePresence>
          {showSettings && (
            <motion.div 
              className="settings-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div 
                className="settings-panel"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <h3>ルーム設定</h3>
                
                <div className="setting-item">
                  <label>最大参加者数</label>
                  <input
                    type="number"
                    min="2"
                    max="20"
                    value={roomSettings.maxParticipants}
                    onChange={(e) => setRoomSettings(prev => ({
                      ...prev,
                      maxParticipants: Number(e.target.value)
                    }))}
                  />
                </div>
                
                <div className="setting-item">
                  <label>チャット許可</label>
                  <input
                    type="checkbox"
                    checked={roomSettings.allowChat}
                    onChange={(e) => setRoomSettings(prev => ({
                      ...prev,
                      allowChat: e.target.checked
                    }))}
                  />
                </div>
                
                <div className="setting-item">
                  <label>スコア表示</label>
                  <input
                    type="checkbox"
                    checked={roomSettings.showScores}
                    onChange={(e) => setRoomSettings(prev => ({
                      ...prev,
                      showScores: e.target.checked
                    }))}
                  />
                </div>
                
                <div className="setting-item">
                  <label>自動次曲</label>
                  <input
                    type="checkbox"
                    checked={roomSettings.autoNext}
                    onChange={(e) => setRoomSettings(prev => ({
                      ...prev,
                      autoNext: e.target.checked
                    }))}
                  />
                </div>
                
                <button 
                  className="close-settings"
                  onClick={() => setShowSettings(false)}
                >
                  閉じる
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default KaraokeRoom
