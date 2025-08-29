import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Music, Mic } from 'lucide-react'
import { useKaraokeStore } from '../store/karaokeStore'
import './LyricsDisplay.css'

interface LyricLine {
  text: string
  startTime: number
  endTime: number
  isCurrent: boolean
}

const LyricsDisplay = () => {
  const { currentSong, currentTime } = useKaraokeStore()
  const [lyrics, setLyrics] = useState<LyricLine[]>([])
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [showControls, setShowControls] = useState(false)
  const [fontSize, setFontSize] = useState(24)
  const [lineSpacing, setLineSpacing] = useState(1.5)
  const [textColor, setTextColor] = useState('#f8fafc')
  const [highlightColor, setHighlightColor] = useState('#667eea')
  
  const containerRef = useRef<HTMLDivElement>(null)
  const currentLineRef = useRef<HTMLDivElement>(null)

  // サンプル歌詞データ（実際の実装ではAPIから取得）
  useEffect(() => {
    if (currentSong) {
      const sampleLyrics: LyricLine[] = [
        { text: "夜に駆ける", startTime: 0, endTime: 5, isCurrent: false },
        { text: "君の声が", startTime: 5, endTime: 10, isCurrent: false },
        { text: "心に響く", startTime: 10, endTime: 15, isCurrent: false },
        { text: "今宵も", startTime: 15, endTime: 20, isCurrent: false },
        { text: "歌い続けよう", startTime: 20, endTime: 25, isCurrent: false },
        { text: "君と一緒に", startTime: 25, endTime: 30, isCurrent: false },
        { text: "夢を見よう", startTime: 30, endTime: 35, isCurrent: false },
        { text: "明日への希望", startTime: 35, endTime: 40, isCurrent: false },
        { text: "胸に抱いて", startTime: 40, endTime: 45, isCurrent: false },
        { text: "歩き続けよう", startTime: 45, endTime: 50, isCurrent: false }
      ]
      setLyrics(sampleLyrics)
    }
  }, [currentSong])

  // 現在の歌詞行を更新
  useEffect(() => {
    if (lyrics.length > 0) {
      const newIndex = lyrics.findIndex(
        (line, index) => 
          currentTime >= line.startTime && 
          currentTime < (lyrics[index + 1]?.startTime || line.endTime)
      )
      
      if (newIndex !== -1 && newIndex !== currentLineIndex) {
        setCurrentLineIndex(newIndex)
        
        // 現在の行を中央にスクロール
        setTimeout(() => {
          if (currentLineRef.current && containerRef.current) {
            const container = containerRef.current
            const currentLine = currentLineRef.current
            const containerHeight = container.clientHeight
            const lineTop = currentLine.offsetTop
            const lineHeight = currentLine.clientHeight
            const scrollTop = lineTop - (containerHeight / 2) + (lineHeight / 2)
            
            container.scrollTo({
              top: scrollTop,
              behavior: 'smooth'
            })
          }
        }, 100)
      }
    }
  }, [currentTime, lyrics, currentLineIndex])

  // 歌詞行の表示
  const renderLyricLine = (line: LyricLine, index: number) => {
    const isCurrent = index === currentLineIndex
    const isPast = index < currentLineIndex
    const isFuture = index > currentLineIndex

    return (
      <motion.div
        key={index}
        ref={isCurrent ? currentLineRef : null}
        className={`lyric-line ${isCurrent ? 'current' : ''} ${isPast ? 'past' : ''} ${isFuture ? 'future' : ''}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: isCurrent ? 1 : (isPast ? 0.6 : 0.4),
          y: 0,
          scale: isCurrent ? 1.05 : 1
        }}
        transition={{ 
          duration: 0.3,
          delay: index * 0.05
        }}
        style={{
          fontSize: `${fontSize}px`,
          lineHeight: lineSpacing,
          color: isCurrent ? highlightColor : textColor
        }}
      >
        {line.text}
      </motion.div>
    )
  }

  if (!currentSong) {
    return null
  }

  return (
    <motion.div 
      className="lyrics-display"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      <div className="lyrics-header">
        <div className="song-info">
          <Music size={20} />
          <span className="song-title">{currentSong.title}</span>
          <span className="song-artist">by {currentSong.artist}</span>
        </div>
        
        <AnimatePresence>
          {showControls && (
            <motion.div 
              className="lyrics-controls"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="control-group">
                <label>フォントサイズ</label>
                <input
                  type="range"
                  min="16"
                  max="48"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="control-slider"
                />
                <span>{fontSize}px</span>
              </div>
              
              <div className="control-group">
                <label>行間</label>
                <input
                  type="range"
                  min="1"
                  max="3"
                  step="0.1"
                  value={lineSpacing}
                  onChange={(e) => setLineSpacing(Number(e.target.value))}
                  className="control-slider"
                />
                <span>{lineSpacing.toFixed(1)}</span>
              </div>
              
              <div className="control-group">
                <label>テキスト色</label>
                <input
                  type="color"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                  className="color-picker"
                />
              </div>
              
              <div className="control-group">
                <label>ハイライト色</label>
                <input
                  type="color"
                  value={highlightColor}
                  onChange={(e) => setHighlightColor(e.target.value)}
                  className="color-picker"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="lyrics-container" ref={containerRef}>
        <div className="lyrics-content">
          {lyrics.map((line, index) => renderLyricLine(line, index))}
        </div>
        
        {lyrics.length === 0 && (
          <div className="no-lyrics">
            <Mic size={48} />
            <p>歌詞がありません</p>
            <p>楽曲を選択してください</p>
          </div>
        )}
      </div>

      <div className="lyrics-footer">
        <div className="progress-info">
          <span className="current-time">{Math.floor(currentTime)}秒</span>
          <span className="total-time">{Math.floor(currentSong.duration)}秒</span>
        </div>
        
        <div className="karaoke-mode">
          <Mic size={16} />
          <span>カラオケモード</span>
        </div>
      </div>
    </motion.div>
  )
}

export default LyricsDisplay
