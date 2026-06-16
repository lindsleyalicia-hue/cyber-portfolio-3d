import { motion } from 'framer-motion'

const products = [
  { id: 1, name: 'Trending Pick #1', price: '$29.99', badge: '🔥 Hot',  asin: 'ASIN1' },
  { id: 2, name: 'Trending Pick #2', price: '$49.99', badge: '⭐ Top',  asin: 'ASIN2' },
  { id: 3, name: 'Trending Pick #3', price: '$19.99', badge: '💎 Best', asin: 'ASIN3' },
]

export default function AmazonHub() {
  return (
    <section className="py-24 px-6 bg-cyber-navy" id="store">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="text-cyber-green font-orbitron text-xs tracking-widest uppercase">Amazon Storefront</span>
          <h2 className="section-title mt-3">Trending <span className="glow-text">Picks</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: i * 0.1 }} whileHover={{ y: -6 }} className="cyber-card text-center">
              <div className="text-2xl mb-3">{p.badge}</div>
              <div className="w-full h-40 bg-cyber-dark rounded-lg mb-4 flex items-center justify-center border border-cyber-blue/10">
                <span className="text-gray-600 text-xs font-orbitron">PRODUCT IMAGE</span>
              </div>
              <h3 className="font-orbitron font-bold text-sm mb-2 text-white">{p.name}</h3>
              <p className="text-cyber-green font-bold text-lg mb-4">{p.price}</p>
              <a href={`https://www.amazon.com/dp/${p.asin}?tag=YOUR-AFFILIATE-TAG`} target="_blank" rel="noreferrer" className="cyber-btn block text-center text-xs w-full">Shop on Amazon</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
