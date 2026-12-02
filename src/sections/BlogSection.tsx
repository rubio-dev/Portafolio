import { useState } from 'react' // State for filtering blog categories
import { Link } from 'react-router' // Link to each individual blog post view

import { BLOG_TOPICS, formatPostDate, getAllPosts } from '../blog/posts.ts' // Markdown-backed blog posts

// CONSTANTS
const ALL_POSTS = getAllPosts() // Preloaded and sorted posts from src/posts/

// ENTRY POINT
// Personal blog index with interactive category filter
export function BlogSection() {
  const [selectedTopic, setSelectedTopic] = useState('Todas')

  // Filter posts by the active category
  const visiblePosts =
    selectedTopic === 'Todas'
      ? ALL_POSTS
      : ALL_POSTS.filter((post) => post.topic === selectedTopic)

  return (
    <section id="blog" className="space-y-6">
      <div
        className="space-y-5 rounded-2xl border border-[var(--border-main)] p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          boxShadow: 'var(--surface-shadow)',
          backdropFilter: 'blur(var(--surface-blur))',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">Blog</h2>
          <span className="rounded-full border border-[var(--border-main)] bg-[var(--bg-badge)] px-3 py-0.5 font-display text-xs font-semibold text-[var(--accent)]">
            {ALL_POSTS.length} {ALL_POSTS.length === 1 ? 'publicación' : 'publicaciones'}
          </span>
        </div>

        <p className="max-w-2xl leading-relaxed text-[var(--text-secondary)]">
          Espacio personal donde comparto proyectos propios, restauraciones de consolas y notas
          técnicas escritas en Markdown.
        </p>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
          {BLOG_TOPICS.map((topic) => {
            const isSelected = topic === selectedTopic

            return (
              <button
                key={topic}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedTopic(topic)}
                className={
                  isSelected
                    ? 'cursor-pointer rounded-lg bg-[var(--accent)] px-3.5 py-1.5 font-display text-xs font-semibold text-neutral-950 transition-colors'
                    : 'cursor-pointer rounded-lg border border-[var(--border-main)] bg-[var(--bg-surface-muted)] px-3.5 py-1.5 font-display text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }
              >
                {topic}
              </button>
            )
          })}
        </div>
      </div>

      {visiblePosts.length > 0 ? (
        <div className="grid gap-4">
          {visiblePosts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group block rounded-2xl border border-[var(--border-main)] p-6 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                boxShadow: 'var(--surface-shadow)',
                backdropFilter: 'blur(var(--surface-blur))',
              }}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                  <span className="rounded-md bg-[var(--bg-badge)] px-2.5 py-0.5 font-display font-semibold text-[var(--accent)]">
                    {post.topic}
                  </span>
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <span>· {post.readingMinutes} min de lectura</span>
                </div>

                <h3 className="text-xl font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                  {post.title}
                </h3>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {post.summary}
                </p>

                <span className="inline-block font-display text-sm font-semibold text-[var(--accent)]">
                  Leer artículo -&gt;
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div
          className="rounded-2xl border border-dashed border-[var(--border-strong)] p-6"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            Todavía no hay publicaciones en esta categoría.
          </p>
        </div>
      )}
    </section>
  )
}
