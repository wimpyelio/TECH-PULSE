# TechPulse — Astro 5 Tech Blog

A fast, SEO-optimised developer blog built with Astro 5, Tailwind CSS, and deployed via GitHub → Vercel.

## Stack

- **Framework**: Astro 5 (Content Layer API)
- **Styling**: Tailwind CSS + `@tailwindcss/typography` — dark mode default
- **Content**: Markdown with Zod-validated frontmatter
- **SEO**: Sitemap, RSS feed, Open Graph, JSON-LD
- **Deploy**: GitHub Actions → Vercel

## Local Development

```bash
npm install
npm run dev
# → http://localhost:4321
```

## Adding a Post

Create a Markdown file in `src/content/blog/<slug>.md`:

```md
---
title: "Your Post Title"
description: "Under 160 characters for SEO."
pubDate: 2025-09-01
tags: ["typescript", "backend"]
readingTime: 7
draft: false
---

Your content here.
```

Push to `main` — GitHub Actions builds and deploys automatically.

## Deployment (First Time)

1. Push this repo to GitHub
2. Create a new project on [vercel.com](https://vercel.com) linked to your repo
3. In Vercel project settings, copy **Project ID** and **Org ID**
4. Create a Vercel token at vercel.com/account/tokens
5. Add these GitHub Secrets to your repo (Settings → Secrets → Actions):
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`
6. Update `site:` in `astro.config.mjs` with your Vercel URL
7. Push to `main` — the workflow handles everything from there

## Frontmatter Schema

| Field | Type | Required | Notes |
|---|---|---|---|
| `title` | string | ✅ | Post title |
| `description` | string (max 160) | ✅ | SEO meta description |
| `pubDate` | date | ✅ | e.g. `2025-09-01` |
| `updatedDate` | date | — | Shows "Updated" label |
| `heroImage` | string | — | Relative or absolute URL |
| `tags` | string[] | — | Shown as pills |
| `readingTime` | number | — | Minutes |
| `draft` | boolean | — | `true` = hidden from listing |
