import { useEffect, useRef } from 'react' // Tab title updates and the article root reference
import Markdown from 'react-markdown' // Safe Markdown rendering in React
import { Link, useParams } from 'react-router' // Back link and route slug parameter
import remarkGfm from 'remark-gfm' // GitHub Flavored Markdown tables and task lists

import { formatPostDate, getPostBySlug } from '../blog/posts.ts' // Post lookup and date formatting
import { useEnterAnimation } from '../animations.ts' // Section entrance animation
import { useLanguage } from '../i18n/language.ts' // Active language copy

// ENTRY POINT
// Individual Markdown blog post view
export function BlogPostSection() {
  const { slug = '' } = useParams()
  const { language, messages } = useLanguage()
  const copy = messages.blog
  const post = getPostBySlug(slug, language)
  const articleRef = useRef<HTMLElement>(null)
  useEnterAnimation(articleRef)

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
        <h2 className="text-2xl font-bold text-[var(--text-primary)]">{copy.notFoundTitle}</h2>
        <p className="text-[var(--text-secondary)]">{copy.notFoundText}</p>
        <Link
          to="/blog"
          className="inline-block font-display text-sm font-semibold text-[var(--accent)] underline underline-offset-4 hover:opacity-80"
        >
          {copy.backToBlog}
        </Link>
      </section>
    )
  }

  return (
    <article
      ref={articleRef}
      className="space-y-6 rounded-2xl border border-[var(--border-main)] p-6 sm:p-8"
      style={{
        backgroundColor: 'var(--bg-surface)',
        boxShadow: 'var(--surface-shadow)',
        backdropFilter: 'blur(var(--surface-blur))',
      }}
    >
      <div data-enter className="space-y-4 border-b border-[var(--border-main)] pb-6">
        <Link
          to="/blog"
          className="inline-block font-display text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
        >
          {copy.backToBlog}
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
          <span className="rounded-md bg-[var(--bg-badge)] px-2.5 py-0.5 font-display font-semibold text-[var(--accent)]">
            {copy.topics[post.topic] ?? post.topic}
          </span>
          <time dateTime={post.date}>{formatPostDate(post.date, language)}</time>
          <span>
            · {post.readingMinutes} {copy.readingTime}
          </span>
          {post.language !== language && (
            <span className="rounded-md border border-[var(--border-main)] px-2 py-0.5">
              {copy.onlyAvailableIn[post.language]}
            </span>
          )}
        </div>

        <h2 lang={post.language} className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          {post.title}
        </h2>
      </div>

      <div data-enter lang={post.language} className="markdown-body">
        <Markdown remarkPlugins={[remarkGfm]}>{post.content}</Markdown>
      </div>
    </article>
  )
}
