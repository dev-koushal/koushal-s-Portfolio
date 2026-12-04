import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

export default function Blog() {
  return <section className="content-section section-shell writing-section"><div className="section-heading"><p className="eyebrow">05 / Writing</p><h2>Notes from<br />building software.</h2></div><div className="writing-copy"><p>Ideas and lessons from working on backend systems, AI infrastructure, cloud deployments, and practical engineering.</p><Link className="text-link" to="/koushal/blogs">Read the articles <ArrowUpRight size={15} /></Link></div></section>
}
