import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'

const sections = [['About', '#about'], ['Experience', '#experience'], ['Projects', '#work'], ['Writing', '/koushal/blogs']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const onHome = location.pathname === '/'

  useEffect(() => {
    if (!open) return undefined
    const handleKeyDown = (event) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return (
    <header className="site-header">
      <nav className="nav-inner" aria-label="Main navigation">
        <a className="brand" href={onHome ? '#home' : '/'} aria-label="Koushal Yadav, home">KY<span>.</span></a>
        <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        <div className={`nav-links ${open ? 'is-open' : ''}`}>
          {sections.map(([name, href]) => href.startsWith('/') ? <Link key={name} to={href} onClick={() => setOpen(false)}>{name}</Link> : <a key={name} href={onHome ? href : `/${href}`} onClick={() => setOpen(false)}>{name}</a>)}
          <a className="nav-resume" href="https://drive.google.com/file/d/1ltevRisarVw6gSXrjULTpO2y6rqDghR_/view" target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Resume <span aria-hidden="true">↗</span></a>
        </div>
      </nav>
    </header>
  )
}
