import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['DM Mono', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        bg: 'var(--bg-primary)',
        surface: 'var(--bg-surface)',
        border: 'var(--border-color)',
        primary: 'var(--text-primary)',
        muted: 'var(--text-muted)',
        accent: 'var(--accent)',
      },
      maxWidth: {
        content: '680px',
      },
      fontSize: {
        display: ['clamp(2.35rem, 1.65rem + 3vw, 3rem)', { lineHeight: '1.1', letterSpacing: '0' }],
        title: ['clamp(1.65rem, 1.25rem + 1.6vw, 2rem)', { lineHeight: '1.1', letterSpacing: '0' }],
        subhead: ['clamp(1.125rem, 1rem + 0.7vw, 1.25rem)', { lineHeight: '1.1', letterSpacing: '0' }],
        body: ['1rem', { lineHeight: '1.75', letterSpacing: '0' }],
      },
      typography: {
        DEFAULT: {
          css: {
            '--tw-prose-body': 'var(--text-primary)',
            '--tw-prose-headings': 'var(--text-primary)',
            '--tw-prose-lead': 'var(--text-muted)',
            '--tw-prose-links': 'var(--text-primary)',
            '--tw-prose-bold': 'var(--text-primary)',
            '--tw-prose-counters': 'var(--text-muted)',
            '--tw-prose-bullets': 'var(--text-muted)',
            '--tw-prose-hr': 'var(--border-color)',
            '--tw-prose-quotes': 'var(--text-primary)',
            '--tw-prose-quote-borders': 'var(--accent)',
            '--tw-prose-captions': 'var(--text-muted)',
            '--tw-prose-code': 'var(--text-primary)',
            '--tw-prose-pre-code': 'var(--text-primary)',
            '--tw-prose-pre-bg': 'var(--bg-surface)',
            color: 'var(--text-primary)',
            fontSize: '1rem',
            lineHeight: '1.75',
            maxWidth: '680px',
            a: {
              color: 'var(--text-primary)',
              fontWeight: '400',
              textDecoration: 'underline',
              textDecorationColor: 'var(--accent)',
              textUnderlineOffset: '0.18em',
              transition: 'color 150ms ease, text-decoration-color 150ms ease',
            },
            'a:hover': {
              color: 'var(--accent)',
            },
            h1: {
              fontFamily: 'Instrument Serif, Georgia, serif',
              fontSize: 'clamp(2.35rem, 1.65rem + 3vw, 3rem)',
              fontWeight: '400',
              lineHeight: '1.1',
              letterSpacing: '0',
            },
            h2: {
              fontFamily: 'Instrument Serif, Georgia, serif',
              fontSize: 'clamp(1.65rem, 1.25rem + 1.6vw, 2rem)',
              fontWeight: '400',
              lineHeight: '1.1',
              letterSpacing: '0',
              marginTop: '2.75em',
            },
            h3: {
              fontFamily: 'Instrument Serif, Georgia, serif',
              fontSize: 'clamp(1.125rem, 1rem + 0.7vw, 1.25rem)',
              fontWeight: '400',
              lineHeight: '1.1',
              letterSpacing: '0',
            },
            p: {
              marginTop: '1.35em',
              marginBottom: '1.35em',
            },
            strong: {
              fontWeight: '500',
            },
            code: {
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              borderRadius: '4px',
              fontFamily: 'DM Mono, Menlo, Monaco, Consolas, monospace',
              fontWeight: '400',
              padding: '0.12em 0.3em',
            },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
            pre: {
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              borderRadius: '0',
              fontFamily: 'DM Mono, Menlo, Monaco, Consolas, monospace',
              padding: '1rem',
            },
            blockquote: {
              borderLeftColor: 'var(--accent)',
              color: 'var(--text-primary)',
              fontFamily: 'Instrument Serif, Georgia, serif',
              fontStyle: 'italic',
              fontWeight: '400',
            },
          },
        },
      },
    },
  },
  plugins: [typography],
};
