# Emilio Rubio — Portafolio y Blog

Personal portfolio and technical blog built with **Vite**, **React**, **TypeScript**, **Tailwind CSS**, and **pnpm**.

## Features

- **Multi-view SPA** with React Router (`/`, `/experience`, `/projects`, `/blog`, `/blog/:slug`, `/skills`, `/utilities`, `/contact`).
- **XMB-inspired dark theme** with GPU-composited flowing wave ribbons and selectable color tints (Carbon, Emerald, Crimson, Amber).
- **Markdown Blog** powered by `react-markdown` + `remark-gfm`, automatically discovering `.md` files in `src/posts/`.
- **Bilingual UI (Spanish / English)** with a language switcher, browser-language detection, and copy in `src/i18n/messages.ts`.
- **Hardware & Tech Showcases** with monochrome console logos (`public/devices/`) and technology logos (`public/tech/`) tinted by the active XMB color, sized for equal optical weight.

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

- `topic` must be one of the category identifiers `Software`, `Sistemas`, or `Hardware y Mods`; the site translates the visible label.
- A file without a language suffix is the Spanish version. Add an English translation next to it with the `.en.md` suffix (for example `bienvenida.md` and `bienvenida.en.md`). Posts without a translation are shown in their original language with a notice.

## Translations

All interface copy lives in `src/i18n/messages.ts`. The Spanish object defines the shape, and TypeScript fails the build if the English object is missing a key.

## Credits

- Technology logos from [Simple Icons](https://simpleicons.org/) (CC0 1.0) and [Devicon](https://devicon.dev/) (MIT License, Copyright (c) 2015 konpa), the latter for C#, SQL Server, Windows, and Playwright. Brand names and logos belong to their respective owners.
- Console logos from [Simple Icons](https://simpleicons.org/) (PlayStation 2, PlayStation 3, PSP, and PS Vita; CC0 1.0) and [Wikimedia Commons](https://commons.wikimedia.org/) (GameCube, iPod, Nintendo DS, Nintendo 3DS, Xbox 360, Wii, and Wii U; public domain), with their viewBox cropped to the drawn area. Brand names and logos belong to their respective owners.
