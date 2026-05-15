---
title: "React Server Components: A Practical Guide for 2025"
description: "Learn React Server Components: how they work, when to use them, and key patterns for Next.js development."
pubDate: 2026-05-04
tags: ["react", "nextjs", "frontend", "typescript", "architecture"]
readingTime: 10
draft: false
---

React Server Components (RSC) have been stable in Next.js since the App Router hit 1.0, and React 19 ships them as a first-class primitive. Despite that, the mental model trips people up constantly — mostly because "server component" sounds like a server-side rendering concept when it's actually something architecturally distinct. Let's fix that.

This is a practical guide. We'll cover how RSC actually works at the request level, when to reach for server vs client components, and patterns that save you from the most common mistakes.

## The Problem RSC Solves

Before React Server Components, the data-fetching story in React apps had one persistent awkwardness: you needed to either fetch data on the server and pass it as props (classic SSR), or fetch data on the client after hydration (the waterfall problem). Both approaches required moving data explicitly across a boundary.

Server Components remove that boundary for read operations. A Server Component runs exclusively on the server — no client JavaScript bundle, no hydration, no effect hooks. It can directly `await` a database call or API request and render the result. The output sent to the client is HTML plus a serialized React tree, not JavaScript that re-runs in the browser.

The practical result: you can fetch data where you use it, without shipping the data-fetching code or its dependencies to the client.

## How React Server Components Actually Work

When a route is requested in a Next.js App Router application, React renders the component tree on the server. Server Components (the default in the App Router) execute completely on the server. Client Components (`'use client'`) are pre-rendered on the server for the initial HTML, then hydrated in the browser.

The output is a React Server Component Payload — a compact representation of the rendered tree that includes both the HTML and enough metadata for React to reconcile on the client without re-running the server components.

This is the key insight: **Server Components don't hydrate**. They render once on the server and their output is static from the browser's perspective. Only Client Components hydrate and become interactive.

## Server vs Client Components: The Decision Model

| Feature | Server Component | Client Component |
|---|---|---|
| Runs on | Server only | Server (pre-render) + Browser |
| `async/await` data fetching | ✅ Yes | ❌ No (use `useEffect` or SWR) |
| Access to cookies/headers | ✅ Yes | ⚠️ Via server action or route handler |
| Browser APIs (localStorage, etc.) | ❌ No | ✅ Yes |
| useState / useEffect / useContext | ❌ No | ✅ Yes |
| Event handlers (onClick, etc.) | ❌ No | ✅ Yes |
| Adds to JS bundle | ❌ No | ✅ Yes |
| Default in Next.js App Router | ✅ Yes | Must opt in with `'use client'` |

The rule of thumb: **start with Server Components, add `'use client'` only when you need interactivity or browser APIs**. Every `'use client'` boundary creates a new "island" of client JavaScript — keep them as leaf nodes when possible.

## Writing Your First Server Component

In the Next.js App Router, every file in the `app/` directory is a Server Component by default. There's no annotation required:

```tsx
// app/blog/page.tsx — Server Component (no 'use client')
import { getPosts } from '@/lib/db';

export default async function BlogPage() {
  // Direct await — no useEffect, no loading state
  const posts = await getPosts({ draft: false });

  return (
    <main>
      <h1>All Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <a href={`/blog/${post.slug}`}>{post.title}</a>
          </li>
        ))}
      </ul>
    </main>
  );
}
```

This component fetches from a database and renders — no API route, no state management, no effect hook. The database query runs on the server and its result is serialized into the page. The browser receives HTML.

## Common RSC Patterns

**Pattern 1: Data fetching at the component level**

Instead of fetching all data at the layout/page level and drilling props down, each Server Component can fetch its own data:

```tsx
// Each section fetches its own data — no prop drilling
export default async function DashboardPage() {
  return (
    <div>
      <RecentActivity />   {/* fetches its own data */}
      <QuickStats />       {/* fetches its own data */}
      <Notifications />    {/* fetches its own data */}
    </div>
  );
}
```

React de-duplicates identical fetch requests via the built-in request cache, so multiple components fetching the same endpoint only trigger one network call per request.

**Pattern 2: Passing Server Components as children**

You can pass a Server Component as `children` to a Client Component — this is how you compose them without breaking the server boundary:

```tsx
// ClientWrapper.tsx
'use client';
import { useState } from 'react';

export function Accordion({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(!open)}>Toggle</button>
      {open && children}
    </div>
  );
}

// page.tsx (Server Component)
import { Accordion } from './ClientWrapper';
import { ServerContent } from './ServerContent'; // Server Component

export default function Page() {
  return (
    <Accordion>
      <ServerContent /> {/* Server Component passed as children — this works */}
    </Accordion>
  );
}
```

The `children` prop crosses the boundary safely. What doesn't work: importing a Server Component directly inside a Client Component file.

## Server Actions and Mutations

Read operations belong in Server Components. Write operations belong in Server Actions — async functions annotated with `'use server'` that run on the server but can be called from the client:

```tsx
// actions.ts
'use server';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';

export async function publishPost(id: string) {
  await db.posts.update({ where: { id }, data: { draft: false } });
  revalidatePath('/blog');
}

// PostActions.tsx — Client Component
'use client';
import { publishPost } from './actions';

export function PublishButton({ postId }: { postId: string }) {
  return (
    <button onClick={() => publishPost(postId)}>
      Publish
    </button>
  );
}
```

Server Actions replace what would have been API route handlers for mutations. They run on the server, have access to your database directly, and can call `revalidatePath` or `revalidateTag` to invalidate the Next.js cache.

For a deeper look at caching patterns that work alongside RSC, see [our guide to Next.js caching](#).

## When to Reach for Client Components

The `'use client'` directive is the right tool when you need:

- **Interactive UI** — any `onClick`, `onChange`, or form behavior that requires JavaScript
- **Browser APIs** — `localStorage`, `window`, `document`, geolocation, etc.
- **React state and effects** — `useState`, `useEffect`, `useContext`, and custom hooks
- **Real-time updates** — WebSocket subscriptions, polling with `useInterval`
- **Third-party libraries** — most animation libraries (Framer Motion), chart libraries, and UI component libraries assume client-side rendering

The mistake to avoid is making a whole page or layout a Client Component because one small piece of it needs interactivity. Extract the interactive piece into a small Client Component, keep the rest as Server Components:

```tsx
// Correct: small client island
'use client';
export function LikeButton({ postId }: { postId: string }) {
  const [liked, setLiked] = useState(false);
  return <button onClick={() => setLiked(true)}>{liked ? '❤️' : '🤍'}</button>;
}

// page.tsx stays as a Server Component — only the button is a Client Component
```

## Conclusion

React Server Components require a small but real shift in how you think about data flow in React. The payoff is significant: no client-side data fetching waterfalls, smaller JavaScript bundles, and the ability to query your database directly in components without a round-trip through an API layer.

The practical starting point: treat everything as a Server Component until you need interactivity, then add `'use client'` to the smallest possible subtree. Keep Server Actions for mutations. Avoid hoisting Client Components to parent nodes unnecessarily. Those three habits alone will get you most of the RSC benefit with minimal friction.
