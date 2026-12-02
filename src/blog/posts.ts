// CONSTANTS
export const BLOG_TOPICS = ['Todas', 'Software', 'Sistemas', 'Hardware y Mods']

const WORDS_PER_MINUTE = 200 // Average reading speed for estimating duration
const POST_DATE_FORMATTER = new Intl.DateTimeFormat('es-MX', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})
const RAW_POST_FILES = import.meta.glob('../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

// TYPES
export type BlogPost = {
  slug: string // URL slug used in /blog/:slug
  title: string // Main post title
  date: string // ISO date (YYYY-MM-DD) used for sorting
  topic: string // Visible category used for filtering
  summary: string // Short summary displayed in the blog list
  readingMinutes: number // Estimated reading time in minutes
  content: string // Markdown body without frontmatter
}

// FUNCTIONS
// Extracts a clean slug from the Markdown file path
function extractSlug(filePath: string): string {
  const fileName = filePath.split('/').pop() ?? ''

  return fileName.replace(/\.md$/, '')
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
  const slug = extractSlug(filePath)
  const { metadata, content } = parseFrontmatter(rawMarkdown)

  return {
    slug,
    title: metadata.title || slug,
    date: metadata.date || '2026-12-01',
    topic: metadata.topic || 'Software',
    summary: metadata.summary || '',
    readingMinutes: estimateReadingMinutes(content),
    content,
  }
}

// ENTRY POINT
// Formats an ISO date (YYYY-MM-DD) for Spanish display
export function formatPostDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number)

  if (!year || !month || !day) {
    return isoDate
  }

  const parsedDate = new Date(year, month - 1, day)

  return POST_DATE_FORMATTER.format(parsedDate)
}

// Returns all blog posts sorted from newest to oldest
export function getAllPosts(): BlogPost[] {
  return Object.entries(RAW_POST_FILES)
    .map(([filePath, rawMarkdown]) => buildPost(filePath, rawMarkdown))
    .sort((firstPost, secondPost) => secondPost.date.localeCompare(firstPost.date))
}

// Finds a single blog post by its slug
export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug)
}
