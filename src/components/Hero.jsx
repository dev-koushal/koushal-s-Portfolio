import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react'

const links = {
  github: 'https://github.com/dev-koushal',
  linkedin: 'https://www.linkedin.com/in/koushal-yadav/',
  resume: 'https://drive.google.com/file/d/1ltevRisarVw6gSXrjULTpO2y6rqDghR_/view',
}

export default function Hero() {
  return (
    <section id="home" className="hero section-shell">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> Bhopal, India <span className="eyebrow-separator">/</span> Computer Science &amp; Engineering</p>
        <h1>Koushal Yadav<span className="accent-period">.</span></h1>
        <p className="hero-role">Full Stack Software Engineer</p>
        <p className="hero-summary">I build dependable backend systems, AI workflows, and full stack products — with care for the details that make software secure, observable, and useful.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">Explore projects <ArrowDown size={16} /></a>
          <a className="text-link" href={links.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={15} /></a>
          <a className="text-link" href={links.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
          <a className="text-link" href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
        </div>
      </div>
      <div className="hero-aside" aria-label="Engineering areas">
        <p className="eyebrow">Working across</p>
        <ul><li>Backend systems</li><li>AI &amp; agent workflows</li><li>Cloud infrastructure</li><li>Full stack applications</li></ul>
        <a className="aside-link" href="#experience">Experience at MetaBulls <ArrowDown size={14} /></a>
      </div>
      <div className="hero-index" aria-hidden="true">01 <span /> ENGINEERING PORTFOLIO</div>
    </section>
  )
}
