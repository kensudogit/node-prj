import { motion } from 'framer-motion'
import SongSelector from '../components/SongSelector'
import './PageStyles.css'

const SongList = () => {
  return (
    <motion.div 
      className="song-list-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SongSelector />
    </motion.div>
  )
}

export default SongList
