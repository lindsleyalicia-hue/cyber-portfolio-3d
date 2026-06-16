import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { path: '/',          label: 'Home' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/store',     label: 'Store' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cyber-black/80 backdrop-blur-md border-b border-cyber-blue/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-orbitron font-black text-xl glow-text tracking-widest">
          ALLI<span className="text-cyber-purple">OPS</span>DEV
        </Link>
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ path, label }) => (
            <li key={path}>
              <Link to={path} className={`font-orbitron text-xs uppercase tracking-widest transition-colors duration-300 ${ pathname === path ? 'text-cyber-blue glow-text' : 'text-gray-400 hover:text-cyber-blue' }`}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <a href="https://createwithalli-com.pages.dev" target="_blank" rel="noreferrer" className="hidden md:block cyber-btn text-xs">Launch Site</a>
        <button onClick={() => setOpen(!open)} className="md:hidden text-cyber-blue text-2xl" aria-label="Toggle menu">{open ? '✕' : '☰'}</button>
      </div>
      {open && (
        <div className="md:hidden bg-cyber-dark border-t border-cyber-blue/20 px-6 py-4 flex flex-col gap-4">
          {links.map(({ path, label }) => (
            <Link key={path} to={path} onClick={() => setOpen(false)} className="font-orbitron text-xs uppercase tracking-widest text-gray-300 hover:text-cyber-blue">{label}</Link>
          ))}
        </div>
      )}
    </nav>
  )
}
