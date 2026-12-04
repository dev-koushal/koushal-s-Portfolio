import { Link } from 'react-router'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { articles, articleNotes } from '../data/articles'
import TechnicalThumbnail from '../components/TechnicalThumbnail'

export default function BlogPage() {
  return (
    <main className="blog-page section-shell">
      <Link className="text-link blog-back" to="/"><ArrowLeft size={15} /> Back to portfolio</Link>
      <p className="eyebrow">Writing</p>
      <h1>Notes from building software.</h1>
      <p className="blog-intro">Ideas and lessons from working on backend systems, AI infrastructure, cloud deployments, and practical engineering.</p>
      <div className="article-list">
        {articles.map((article) => (
          <article className="article-row" key={article.id}>
            <div className="article-image"><TechnicalThumbnail article={article} /></div>
            <div className="article-copy">
              <p className="eyebrow">{article.date} / {article.category}</p>
              <h2>{article.title}</h2>
              <p>{article.description}</p>
              <details className="article-details">
                <summary className="text-link">Read article <ArrowUpRight size={15} /></summary>
                <div className="article-body">
                  <p>{article.intro}</p>
                  {article.sections.map(([heading, body]) => <p key={heading}><strong>{heading}.</strong> {body}</p>)}
                  <p><strong>{articleNotes[article.id][0]}.</strong> {articleNotes[article.id][1]}</p>
                </div>
              </details>
            </div>
          </article>
        ))}
      </div>
      <footer className="blog-footer"><Link to="/">Koushal Yadav</Link><span>&copy; 2026</span></footer>
    </main>
  )
}
