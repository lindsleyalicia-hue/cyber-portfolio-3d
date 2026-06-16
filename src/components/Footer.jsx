export default function Footer() {
  return (
    <footer className="bg-cyber-black border-t border-cyber-blue/10 py-10 px-6 text-center">
      <p className="font-orbitron text-xs tracking-widest text-gray-500 uppercase">
        &copy; {new Date().getFullYear()} AlliOpsDev · Built with React + Three.js · Deployed on Cloudflare
      </p>
      <div className="mt-4 flex justify-center gap-6">
        <a href="https://github.com/lindsleyalicia-hue" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-cyber-blue transition-colors text-xs font-orbitron tracking-widest">GitHub</a>
        <a href="https://createwithalli-com.pages.dev" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-cyber-blue transition-colors text-xs font-orbitron tracking-widest">Live Site</a>
      </div>
    </footer>
  )
}
