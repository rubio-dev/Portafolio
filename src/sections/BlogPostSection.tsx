import { useEffect } from 'react' // Updates the browser tab title for the current post
import Markdown from 'react-markdown' // Safe Markdown rendering in React
import { Link, useParams } from 'react-router' // Back link and route slug parameter
import remarkGfm from 'remark-gfm' // GitHub Flavored Markdown tables and task lists

import { formatPostDate, getPostBySlug } from '../blog/posts.ts' // Post lookup and date formatting

// ENTRY POINT
// Individual Markdown blog post view
export function BlogPostSection() {
  const { slug = '' } = useParams()
  const post = getPostBySlug(slug)

  // Reflect the post title in the browser tab
  useEffect(() => {
    if (post) {
      document.title = `${post.title} — Emilio Rubio`
    }
  }, [post])

  // Render a clear fallback when the slug matches no post
  if (!post) {
    return (
      <section
        className="space-y-4 rounded-2xl border border-[var(--border-main)] p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          boxShadow: 'var(--surface-shadow)',
          backdropFilter: 'blur(var(--surface-blur))',
        }}
      >
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">Publicación no encontrada</h2>
        <p className="text-[var(--text-secondary)]">
          El artículo que buscas no existe o fue movido.
        </p>
        <Link
          to="/blog"
          className="inline-block font-display text-sm font-semibold text-[var(--accent)] underline underline-offset-4 hover:opacity-80"
        >
          &lt;- Volver al Blog
        </Link>
      </section>
    )
  }

  return (
    <article
      className="space-y-6 rounded-2xl border border-[var(--border-main)] p-6 sm:p-8"
      style={{
        backgroundColor: 'var(--bg-surface)',
        boxShadow: 'var(--surface-shadow)',
        backdropFilter: 'blur(var(--surface-blur))',
      }}
    >
      <div className="space-y-4 border-b border-[var(--border-main)] pb-6">
        <Link
          to="/blog"
          className="inline-block font-display text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
        >
          &lt;- Volver al Blog
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
          <span className="rounded-md bg-[var(--bg-badge)] px-2.5 py-0.5 font-display font-semibold text-[var(--accent)]">
            {post.topic}
          </span>
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span>· {post.readingMinutes} min de lectura</span>
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          {post.title}
        </h2>
      </div>

      <div className="markdown-body">
        <Markdown remarkPlugins={[remarkGfm]}>{post.content}</Markdown>
      </div>
    </article>
  )
}
