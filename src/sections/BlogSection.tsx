import { useRef, useState } from 'react' // Section root reference and category filter state
import { Link } from 'react-router' // Link to each individual blog post view

import { BLOG_TOPICS, formatPostDate, getAllPosts } from '../blog/posts.ts' // Markdown-backed blog posts
import { useEnterAnimation } from '../animations.ts' // Section entrance animation
import { useLanguage } from '../i18n/language.ts' // Active language copy

// CONSTANTS
const ALL_TOPICS = 'all' // Filter value that shows every post

// ENTRY POINT
// Personal blog index with interactive category filter
export function BlogSection() {
  const [selectedTopic, setSelectedTopic] = useState(ALL_TOPICS)
  const { language, messages } = useLanguage()
  const copy = messages.blog
  const posts = getAllPosts(language)
  const sectionRef = useRef<HTMLElement>(null)
  useEnterAnimation(sectionRef)

  // Filter posts by the active category
  const visiblePosts =
    selectedTopic === ALL_TOPICS ? posts : posts.filter((post) => post.topic === selectedTopic)

  return (
    <section ref={sectionRef} id="blog" className="space-y-6">
      <div
        data-enter
        className="space-y-5 rounded-2xl border border-[var(--border-main)] p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          boxShadow: 'var(--surface-shadow)',
          backdropFilter: 'blur(var(--surface-blur))',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            {copy.title}
          </h2>
          <span className="rounded-full border border-[var(--border-main)] bg-[var(--bg-badge)] px-3 py-0.5 font-display text-xs font-semibold text-[var(--accent)]">
            {posts.length} {posts.length === 1 ? copy.postCountOne : copy.postCountOther}
          </span>
        </div>

        <p className="max-w-2xl leading-relaxed text-[var(--text-secondary)]">
          {copy.description}
        </p>

        {posts.length > 0 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label={copy.filterLabel}>
            {[ALL_TOPICS, ...BLOG_TOPICS].map((topic) => {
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
                  {copy.topics[topic] ?? topic}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {visiblePosts.length > 0 ? (
        <div className="grid gap-4">
          {visiblePosts.map((post) => (
            <Link
              data-enter
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group block rounded-2xl border border-[var(--border-main)] p-6 transition-[translate,border-color] duration-300 ease-smooth hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                boxShadow: 'var(--surface-shadow)',
                backdropFilter: 'blur(var(--surface-blur))',
              }}
            >
              <div className="space-y-3">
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

                <h3 lang={post.language} className="text-xl font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                  {post.title}
                </h3>

                <p lang={post.language} className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {post.summary}
                </p>

                <span className="inline-block font-display text-sm font-semibold text-[var(--accent)]">
                  {copy.readMore}
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div
          data-enter
          className="rounded-2xl border border-dashed border-[var(--border-strong)] p-6"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {posts.length === 0 ? copy.emptyBlog : copy.emptyTopic}
          </p>
        </div>
      )}
    </section>
  )
}
