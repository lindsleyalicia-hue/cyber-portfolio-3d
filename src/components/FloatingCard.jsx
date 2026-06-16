import { motion } from 'framer-motion'

export default function FloatingCard({ icon, title, description, delay = 0, glowColor = '#00d4ff' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="cyber-card cursor-default"
    >
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-orbitron font-bold text-lg mb-2" style={{ color: glowColor }}>{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </motion.div>
  )
}
