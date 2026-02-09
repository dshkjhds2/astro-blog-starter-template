# CLAUDE.md

## Project Overview

Astro blog starter template deployed to Cloudflare Workers. A minimal, performant blog built with Astro 5, Markdown/MDX content collections, and vanilla CSS. Ships zero client-side JavaScript by default.

## Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server (localhost:4321) |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview production build locally via Wrangler |
| `npm run check` | Validate: build + TypeScript + dry-run deploy |
| `npm run deploy` | Deploy to Cloudflare Workers |
| `npm run cf-typegen` | Generate Cloudflare type definitions |

There is no test suite, linter, or formatter configured. Use `npm run check` to validate the build and TypeScript types.

## Architecture

```
src/
├── components/          # Reusable .astro components (PascalCase)
│   ├── BaseHead.astro   # SEO meta tags, fonts, Open Graph
│   ├── Header.astro     # Site navigation
│   ├── HeaderLink.astro # Nav link with active-state detection
│   ├── Footer.astro     # Footer with social links
│   └── FormattedDate.astro  # Date display helper
├── layouts/
│   └── BlogPost.astro   # Blog post page layout
├── pages/               # File-based routing
│   ├── index.astro      # Home page (/)
│   ├── about.astro      # About page (/about)
│   ├── blog/
│   │   ├── index.astro      # Blog listing (/blog)
│   │   └── [...slug].astro  # Dynamic blog post routes (/blog/:slug)
│   └── rss.xml.js       # RSS feed (/rss.xml)
├── content/
│   └── blog/            # Markdown/MDX blog posts
├── styles/
│   └── global.css       # Global styles, CSS variables, typography
├── content.config.ts    # Content collection schema (Zod)
├── consts.ts            # Site-wide constants (SITE_TITLE, SITE_DESCRIPTION)
└── env.d.ts             # TypeScript ambient declarations for Cloudflare
```

**Static assets** live in `public/` (fonts, favicon, placeholder images).

## Content Collections

Blog posts are in `src/content/blog/` as `.md` or `.mdx` files. The schema is defined in `src/content.config.ts`:

```
title: string (required)
description: string (required)
pubDate: Date (required)
updatedDate: Date (optional)
heroImage: string (optional)
```

Posts are queried with `getCollection('blog')` from `astro:content` and sorted by `pubDate` descending.

## Key Conventions

- **Components**: PascalCase `.astro` files. Props typed via TypeScript interfaces in the frontmatter fence.
- **Blog posts**: kebab-case filenames. The filename becomes the URL slug.
- **Constants**: UPPER_SNAKE_CASE in `src/consts.ts`.
- **CSS**: Vanilla CSS only. Scoped `<style>` blocks inside `.astro` components. Global styles and CSS variables in `src/styles/global.css`.
- **No UI frameworks**: No React/Vue/Svelte. Pure Astro components.
- **Layouts**: Use Astro's `<slot />` pattern for content composition.
- **Routing**: File-based. Dynamic routes use `getStaticPaths()` in `[...slug].astro`.

## Configuration

- **`astro.config.mjs`**: Integrations (MDX, sitemap), Cloudflare adapter with platform proxy.
- **`tsconfig.json`**: Extends `astro/tsconfigs/strict` with `strictNullChecks: true`.
- **`wrangler.json`**: Cloudflare Workers config (Node.js compat, source maps, observability).
- **Site URL**: Set to `https://example.com` in `astro.config.mjs` (used for RSS/sitemap generation).

## Deployment

Deploys to Cloudflare Workers via `npm run deploy` (requires Wrangler authentication). Build output goes to `./dist/` with a Workers entry at `./dist/_worker.js/index.js`.

## Styling

- Custom font: Atkinson (WOFF files in `public/fonts/`)
- Content max-width: 720px
- Mobile breakpoint: 720px
- Color accent: `--accent: #2337ff`
- No CSS preprocessors or utility frameworks
