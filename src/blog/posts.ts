import { DATE_LOCALES } from '../i18n/language.ts' // Intl locale per language
import type { Language } from '../i18n/language.ts' // Supported language identifiers

// CONSTANTS
// Topic identifiers used in frontmatter; visible labels come from messages.blog.topics
export const BLOG_TOPICS = ['Software', 'Sistemas', 'Hardware y Mods']

const DEFAULT_POST_LANGUAGE: Language = 'es' // Language of files without a suffix (bienvenida.md)
const WORDS_PER_MINUTE = 200 // Average reading speed for estimating duration
const RAW_POST_FILES = import.meta.glob('../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

// Every language version of every post, parsed once when the module loads
const ALL_POST_VERSIONS = Object.entries(RAW_POST_FILES).map(([filePath, rawMarkdown]) =>
  buildPost(filePath, rawMarkdown),
)

// TYPES
export type BlogPost = {
  slug: string // URL slug used in /blog/:slug
  language: Language // Language the post is written in
  title: string // Main post title
  date: string // ISO date (YYYY-MM-DD) used for sorting
  topic: string // Visible category used for filtering
  summary: string // Short summary displayed in the blog list
  readingMinutes: number // Estimated reading time in minutes
  content: string // Markdown body without frontmatter
}

// FUNCTIONS
// Reads slug and language from the file name: post.md is Spanish, post.en.md is English
function parseFileName(filePath: string): { slug: string; language: Language } {
  const fileName = filePath.split('/').pop() ?? ''
  const match = fileName.match(/^(.+?)(?:\.(es|en))?\.md$/)

  if (!match) {
    return { slug: fileName, language: DEFAULT_POST_LANGUAGE }
  }

  return { slug: match[1], language: (match[2] as Language | undefined) ?? DEFAULT_POST_LANGUAGE }
}

// Estimates reading time in minutes from the Markdown word count
function estimateReadingMinutes(markdownBody: string): number {
  const words = markdownBody.trim().split(/\s+/).filter(Boolean).length

  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
}

// Splits simple YAML frontmatter from the Markdown body
function parseFrontmatter(rawMarkdown: string): { metadata: Record<string, string>; content: string } {
  const match = rawMarkdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)

  if (!match) {
    return { metadata: {}, content: rawMarkdown.trim() }
  }

  const metadata: Record<string, string> = {}
  const headerLines = match[1].split(/\r?\n/)

  // Read each key: value pair from the metadata block
  for (const line of headerLines) {
    const separatorIndex = line.indexOf(':')

    if (separatorIndex === -1) {
      continue
    }

    const key = line.slice(0, separatorIndex).trim()
    const rawValue = line.slice(separatorIndex + 1).trim()
    metadata[key] = rawValue.replace(/^["']|["']$/g, '')
  }

  return { metadata, content: match[2].trim() }
}

// Builds a typed blog post from a raw Markdown file
function buildPost(filePath: string, rawMarkdown: string): BlogPost {
  const { slug, language } = parseFileName(filePath)
  const { metadata, content } = parseFrontmatter(rawMarkdown)

  return {
    slug,
    language,
    title: metadata.title || slug,
    date: metadata.date || '2026-12-01',
    topic: metadata.topic || 'Software',
    summary: metadata.summary || '',
    readingMinutes: estimateReadingMinutes(content),
    content,
  }
}

// Picks the version of each post written in the requested language, falling back to the original
function selectPostVersions(language: Language): BlogPost[] {
  const postsBySlug = new Map<string, BlogPost>()

  // Keep the first version seen per slug unless a version in the requested language appears
  for (const post of ALL_POST_VERSIONS) {
    const current = postsBySlug.get(post.slug)
    const isPreferred =
      post.language === language || (current?.language !== language && post.language === DEFAULT_POST_LANGUAGE)

    if (!current || isPreferred) {
      postsBySlug.set(post.slug, post)
    }
  }

  return [...postsBySlug.values()].sort((firstPost, secondPost) =>
    secondPost.date.localeCompare(firstPost.date),
  )
}

// ENTRY POINT
// Formats an ISO date (YYYY-MM-DD) in the reader's language
export function formatPostDate(isoDate: string, language: Language): string {
  const [year, month, day] = isoDate.split('-').map(Number)

  if (!year || !month || !day) {
    return isoDate
  }

  const parsedDate = new Date(year, month - 1, day)
  const formatter = new Intl.DateTimeFormat(DATE_LOCALES[language], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return formatter.format(parsedDate)
}

// Returns all blog posts in the requested language, sorted from newest to oldest
export function getAllPosts(language: Language): BlogPost[] {
  return selectPostVersions(language)
}

// Finds a single blog post by its slug in the requested language
export function getPostBySlug(slug: string, language: Language): BlogPost | undefined {
  return selectPostVersions(language).find((post) => post.slug === slug)
}
