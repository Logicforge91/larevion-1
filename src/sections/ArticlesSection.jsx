import { useMemo, useState } from 'react';
import { SectionHeading } from '../components/shared/ui';
import { articles } from '../data/portfolio/articles.js';

const topics = ['All topics', ...new Set(articles.map(({ topic }) => topic))];

const articleSearchIndex = new Map(articles.map((article) => [
  article.slug,
  [
    article.title,
    article.topic,
    article.summary,
    ...article.tags,
    ...article.sections.flatMap(({ heading, body, points }) => [heading, body, ...points]),
  ].join(' ').toLowerCase(),
]));

function articleMatchesQuery(article, query) {
  if (!query) return true;
  return articleSearchIndex.get(article.slug)?.includes(query) ?? false;
}

function ArticleCard({ article, index }) {
  return (
    <article className="article-card" aria-labelledby={`article-${article.slug}`}>
      <div className="article-card__header">
        <span className="article-card__index">0{index + 1}</span>
        <div className="article-card__meta">
          <span>Technical article</span>
          <span>{article.readTime} read</span>
        </div>
      </div>
      <span className="article-card__topic">{article.topic}</span>
      <h3 id={`article-${article.slug}`}>{article.title}</h3>
      <p className="article-card__summary">{article.summary}</p>
      <ul className="article-card__tags" aria-label="Article topics">
        {article.tags.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
      <details className="article-card__details">
        <summary><span>Read tutorial</span><i className="bi bi-arrow-up-right" aria-hidden="true" /></summary>
        <div className="article-card__content">
          {article.sections.map(({ heading, body, points }) => (
            <div key={heading} aria-labelledby={`${article.slug}-${heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
              <h4 id={`${article.slug}-${heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>{heading}</h4>
              <p>{body}</p>
              <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          ))}
        </div>
      </details>
    </article>
  );
}

export default function ArticlesSection() {
  const [topic, setTopic] = useState('All topics');
  const [query, setQuery] = useState('');
  const normalizedQuery = query.trim().toLowerCase();
  const visibleArticles = useMemo(() => articles.filter((article) => (
    (topic === 'All topics' || article.topic === topic)
    && articleMatchesQuery(article, normalizedQuery)
  )), [normalizedQuery, topic]);

  return (
    <section id="articles" className="articles-section" aria-labelledby="articlesTitle">
      <div className="site-container">
        <SectionHeading eyebrow="Knowledge center / blog" id="articlesTitle" title="Technical knowledge, built from real engineering work.">
          Practical tutorials on APIs, data, security, integrations, and the habits that make backend systems easier to operate.
        </SectionHeading>

        <div className="articles-hub">
          <aside className="articles-hub__intro">
            <div className="articles-hub__topline"><span><i aria-hidden="true" />Field notes</span><small>Library / 01</small></div>
            <h3>Patterns for systems that stay understandable.</h3>
            <p>Short, practical notes from the work: boundaries, failure paths, data decisions, and the small choices that make software easier to trust.</p>
            <div className="articles-hub__stats" aria-label="Knowledge center statistics">
              <span><strong>{articles.length.toString().padStart(2, '0')}</strong> tutorials</span>
              <span><strong>{topics.length - 1}</strong> themes</span>
            </div>
          </aside>

          <div className="articles-toolbar">
            <div className="articles-toolbar__header"><span>Explore the library</span><small>Search / filter / read</small></div>
            <label className="articles-search">
              <span className="visually-hidden">Search technical articles</span>
              <i className="bi bi-search" aria-hidden="true" />
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search topics or techniques" />
              {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear article search"><i className="bi bi-x-lg" aria-hidden="true" /></button>}
            </label>
            <div className="articles-filters" role="group" aria-label="Filter articles by topic">
              {topics.map((value) => (
                <button key={value} type="button" aria-pressed={topic === value} onClick={() => setTopic(value)}>{value}</button>
              ))}
            </div>
          </div>
        </div>

        <p className="articles-result-count" aria-live="polite">
          Showing {visibleArticles.length} of {articles.length} tutorials
        </p>

        <div className="articles-grid">
          {visibleArticles.map((article, index) => <ArticleCard key={article.slug} article={article} index={index} />)}
          {!visibleArticles.length && (
            <p className="articles-empty">No tutorials match that search. Try another topic or phrase.</p>
          )}
        </div>
      </div>
    </section>
  );
}
