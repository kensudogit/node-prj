import { motion } from 'framer-motion'
import KaraokeRoomComponent from '../components/KaraokeRoom'
import './PageStyles.css'

const KaraokeRoom = () => {
  return (
    <motion.div 
      className="karaoke-room-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <KaraokeRoomComponent />
    </motion.div>
  )
}

export default KaraokeRoom
