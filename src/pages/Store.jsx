import AmazonHub from '../components/AmazonHub'
import { motion } from 'framer-motion'

export default function Store() {
  return (
    <main className="pt-24 min-h-screen">
      <div className="text-center px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="text-cyber-green font-orbitron text-xs tracking-widest uppercase">Shop</span>
          <h1 className="section-title mt-3">Amazon <span className="glow-text">Store</span></h1>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">Curated trending products — hand-picked by AlliOpsDev.</p>
        </motion.div>
      </div>
      <AmazonHub />
    </main>
  )
}
