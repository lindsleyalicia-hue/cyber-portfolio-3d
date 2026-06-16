import { motion } from 'framer-motion'

const projects = [
  { title: 'Cyber Portfolio 3D', desc: 'This site — React, Three.js, Cloudflare Pages.', tags: ['React', 'Three.js', 'Cloudflare'], color: '#00d4ff' },
  { title: 'AI Agent Pipeline',  desc: 'Automated LLM agent workflows for content & security audits.', tags: ['Python', 'LangChain', 'AI'], color: '#7b2fff' },
  { title: 'Amazon Hub',         desc: 'Affiliate storefront with trending product curation engine.', tags: ['React', 'Node.js', 'Amazon API'], color: '#00ff9d' },
]

export default function Portfolio() {
  return (
    <main className="pt-24 pb-20 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="text-cyber-blue font-orbitron text-xs tracking-widest uppercase">Work</span>
          <h1 className="section-title mt-3">Portfolio</h1>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} whileHover={{ y: -6 }} className="cyber-card">
              <div className="h-40 rounded bg-cyber-black mb-4 border border-cyber-blue/10 flex items-center justify-center">
                <span className="font-orbitron text-xs text-gray-600">PROJECT PREVIEW</span>
              </div>
              <h3 className="font-orbitron font-bold text-base mb-2" style={{ color: p.color }}>{p.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map(t => (
                  <span key={t} className="text-xs font-orbitron px-2 py-1 border border-cyber-blue/30 text-cyber-blue rounded">{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}
