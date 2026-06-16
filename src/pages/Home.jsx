import { motion } from 'framer-motion'
import HeroScene from '../components/HeroScene'
import FloatingCard from '../components/FloatingCard'
import AmazonHub from '../components/AmazonHub'

const skills = [
  { icon: '🛡️', title: 'Cyber Security',  description: 'Ethical hacking, vulnerability assessment, CompTIA Security+, and defensive architecture.', delay: 0,   glowColor: '#00d4ff' },
  { icon: '🧠', title: 'AI & Agents',     description: 'Building and deploying AI agents, automation pipelines, and LLM-powered applications.', delay: 0.1, glowColor: '#7b2fff' },
  { icon: '⚡', title: 'Full Stack Dev',  description: 'React, Node.js, Cloudflare Workers, and edge-first architecture for blazing-fast UIs.', delay: 0.2, glowColor: '#ff2d78' },
  { icon: '🎨', title: '3D & Design',     description: 'Three.js, WebGL, and motion design — transforming interfaces into immersive experiences.', delay: 0.3, glowColor: '#00ff9d' },
]

export default function Home() {
  return (
    <main>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cyber-grid bg-grid animate-grid-scroll opacity-30" />
        <div className="absolute inset-0 bg-hero-gradient" />
        <HeroScene />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-cyber-green font-orbitron text-xs tracking-[0.4em] uppercase mb-6 block">AlliOpsDev · Full Stack · Cyber · AI</span>
            <h1 className="section-title text-5xl md:text-7xl mb-6">CREATE<br /><span className="glow-text">WITH ALLI</span></h1>
            <p className="text-gray-400 text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 leading-relaxed">3D-animated portfolio & Amazon storefront hub. Built on the edge. Powered by AI.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/portfolio" className="cyber-btn">View Portfolio</a>
            <a href="/store" className="cyber-btn border-cyber-purple text-cyber-purple hover:bg-cyber-purple hover:text-white">Amazon Store</a>
          </motion.div>
        </div>
      </section>
      <section className="py-24 px-6 bg-cyber-dark">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <span className="text-cyber-blue font-orbitron text-xs tracking-widest uppercase">What I Do</span>
            <h2 className="section-title mt-3">Core <span className="text-cyber-purple" style={{ textShadow: '0 0 20px #7b2fff' }}>Stack</span></h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((s) => <FloatingCard key={s.title} {...s} />)}
          </div>
        </div>
      </section>
      <AmazonHub />
    </main>
  )
}
