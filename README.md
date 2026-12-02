# Emilio Rubio — Portafolio y Blog

Personal portfolio and technical blog built with **Vite**, **React**, **TypeScript**, **Tailwind CSS**, and **pnpm**.

## Features

- **Multi-view SPA** with React Router (`/`, `/experience`, `/blog`, `/blog/:slug`, `/skills`, `/contact`).
- **XMB-inspired dark theme** with GPU-composited flowing wave ribbons and selectable color tints (Carbon, Emerald, Crimson, Amber).
- **Markdown Blog** powered by `react-markdown` + `remark-gfm`, automatically discovering `.md` files in `src/posts/`.
- **Hardware & Tech Showcases** with local console photos (`public/devices/`) and technology SVG logos (`public/tech/`).

## Scripts

```bash
pnpm install       # Install dependencies
pnpm dev           # Start development server
pnpm build         # Type-check and build for production
pnpm preview       # Preview production build
pnpm lint          # Run oxlint
pnpm run doctor    # Run React Doctor diagnostics
```

## Adding a Blog Post

Create a `.md` file inside `src/posts/` with YAML frontmatter:

```markdown
---
title: Post title
date: 2026-12-01
topic: Software
summary: Short summary displayed on the blog index.
---

Your Markdown content here.
```
