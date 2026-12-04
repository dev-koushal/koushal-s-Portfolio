const impact = [
  ['Messaging reliability', 'Migrated WhatsApp messaging from Baileys to Meta WhatsApp Cloud API; delivery success improved from ~93% to ~97–98%, with latency around 80–180 ms and throughput scaling from ~200 to ~600 msg/s.'],
  ['Flow engine', 'Proposed and co-implemented a centralized Node.js/TypeScript flow engine for inbound/outbound messaging using strategy-based processing, increasing message-processing throughput by ~2x and reducing duplicate handler logic by ~40%.'],
  ['Financial correctness', 'Built a double-entry wallet ledger with idempotent refund processing and reconciliation; automated ~97-98% of refund resolutions and reduced manual refund effort by ~60%, preventing duplicate financial operations during retries.'],
  ['Tenant security', 'Closed a cross-tenant authorization vulnerability with tenant-scoped JWT context and credentials; penetration testing reported zero unauthorized cross-tenant access in the tested paths.'],
  ['Delivery & operations', 'Co-built CI/CD pipelines and automated API testing with GitHub Actions alongside structured logging and monitoring, decreasing deployment time by ~30% and incident response time by ~45%.'],
]

export default function About() {
  return (
    <>
      <section id="about" className="content-section section-shell">
        <div className="section-heading"><p className="eyebrow">01 / About</p><h2>Engineering with<br />the whole system in mind.</h2></div>
        <div className="about-copy">
          <p className="lead">My work sits at the intersection of backend engineering, product development, and applied AI.</p>
          <p>I care about clear boundaries, reliable data flows, secure access, and systems that remain understandable as they grow. I’m pursuing a B.Tech in Computer Science and Engineering at Oriental College of Technology (2023–2027).</p>
          <div className="about-meta"><span>Bhopal, Madhya Pradesh, India</span><span>Backend · AI systems · Cloud</span></div>
        </div>
      </section>

      <section id="experience" className="content-section section-shell experience-section">
        <div className="section-heading"><p className="eyebrow">02 / Experience</p><h2>Production work,<br />measured by impact.</h2></div>
        <div className="experience-detail">
          <div className="experience-title"><div><h3>MetaBulls Universe</h3><p>Full Stack Developer · Bhopal, MP</p></div><span>May 2026 — Aug 2026</span></div>
          <p className="experience-intro">Built and improved messaging, financial, and delivery infrastructure across a production application.</p>
          <ul className="impact-list">{impact.map(([title, detail]) => <li key={title}><span className="impact-title">{title}</span><span>{detail}</span></li>)}</ul>
        </div>
      </section>

      <section className="content-section section-shell skills-section">
        <div className="section-heading"><p className="eyebrow">03 / Technical range</p><h2>Tools for building<br />useful systems.</h2></div>
        <div className="skill-groups">
          <div><h3>Languages &amp; product</h3><p>JavaScript, TypeScript, Java, React, Redux, Tailwind CSS</p></div>
          <div><h3>Backend &amp; data</h3><p>Node.js, Express, REST APIs, Supabase, PostgreSQL, MongoDB, Redis, transactions, aggregation, optimization</p></div>
          <div><h3>AI &amp; workflows</h3><p>LangChain, LangGraph, LangSmith, RAG, MCP, webhooks</p></div>
          <div><h3>Cloud &amp; delivery</h3><p>AWS, Docker, GitHub Actions, CI/CD, JWT, Razorpay</p></div>
        </div>
      </section>
    </>
  )
}
