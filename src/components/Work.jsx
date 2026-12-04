import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    number: '01', name: 'AiNode', kind: 'AI automation  /  Agentic workflows',
    description: 'A platform for building AI agents and automated workflows that can reason across steps and use external tools.',
    stack: 'LangChain  /  LangGraph  /  MCP  /  Node.js  /  React  /  AWS  /  Docker',
    image: '/Ainode.png', link: 'https://982600.xyz/',
    details: [
      ['Architecture', 'LangGraph supports stateful, multi-step orchestration. MCP connects agents to services such as Gmail, Google Calendar, and Instagram through tool integrations.'],
      ['Infrastructure', 'Deployed on AWS EC2 using Docker and Nginx, with container networking, security groups, CORS, environment configuration, and a production Vite build.'],
      ['Engineering challenge', 'Traced an MCP authentication failure through StdioClientTransport, the spawned child process, and environment inheritance. Correcting secret propagation restored authenticated tool execution.'],
    ],
  },
  {
    number: '02', name: 'Skillio', kind: 'AI-powered learning & analytics  /  Multi-tenant SaaS',
    description: 'A learning platform where independent institutions manage courses, students, content, and access on shared infrastructure.',
    stack: 'React  /  Node.js  /  MongoDB  /  Redis  /  BullMQ  /  Razorpay',
    image: '/LMS.png', link: 'https://skillio-1-bb42.onrender.com/',
    details: [
      ['Tenant isolation', 'Institution-scoped authorization and role-based operations separate educator and student access across shared application infrastructure.'],
      ['Async processing & payments', 'Redis and BullMQ workers with scheduled jobs handle asynchronous work. Razorpay integration uses server-side verification and idempotent payment handling to support enrollment synchronization.'],
      ['Learning workflows', 'Backend APIs support course enrollment, lecture delivery, progress tracking, and institution-scoped resources across educator and student workflows.'],
    ],
  },
]

export default function Work() {
  return (
    <section id="work" className="content-section section-shell projects-section">
      <div className="section-heading"><p className="eyebrow">04 / Selected projects</p><h2>Systems built to<br />solve real problems.</h2><p className="section-note">A closer look at the architecture, constraints, and engineering behind the work.</p></div>
      <div className="project-list-heading"><h3>Recent projects</h3><a href="https://github.com/dev-koushal" target="_blank" rel="noreferrer">Explore more on GitHub <ArrowUpRight size={15} /></a></div>
      <div className="project-list">
        {projects.map((project) => <article className="project" key={project.name}>
          <div className="project-topline"><span>{project.number} / CASE STUDY</span><span>{project.kind}</span></div>
          <div className="project-main">
            <div className={`project-visual ${project.image ? '' : 'project-wordmark'}`}>{project.image ? <img src={project.image} alt={`${project.name} project preview`} loading="lazy" /> : <><span className="project-mark">A<span>i</span></span><span className="project-mark-caption">Agent workflows / Tool integrations</span></>}</div>
            <div className="project-copy"><h3>{project.name}</h3><p>{project.description}</p><p className="project-stack">{project.stack}</p>{project.link && <a className="text-link project-link" href={project.link} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={15} /></a>}</div>
          </div>
          <div className="project-details">{project.details.map(([title, text]) => <div key={title}><h4>{title}</h4><p>{text}</p></div>)}</div>
        </article>)}
      </div>
    </section>
  )
}
