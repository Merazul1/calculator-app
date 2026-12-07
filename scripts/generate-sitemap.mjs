// Writes public/sitemap.xml: every language URL + hreflang alternates (runs before vite build)
import { readFileSync, writeFileSync } from 'node:fs'

const SITE = 'https://smartcalclab.com'
const LANGS = ['en', 'es', 'pt', 'fr', 'de', 'ar', 'hi']
const LOCALIZED = ['', 'salary', 'loan', 'autoloan', 'currency', 'bmi', 'percentage', 'compound']
// Keep aligned with ES_INDEXABLE / isIndexable in src/lib/routes.ts
const ES_INDEXABLE = ['loan', 'compound']
const indexable = (l, p) => l === 'en' || (l === 'es' && ES_INDEXABLE.includes(p))

// Read all guide slugs directly from src/data/guides.ts so sitemap never misses a guide
const guidesSrc = readFileSync('src/data/guides.ts', 'utf8')
const guideSlugs = [...guidesSrc.matchAll(/slug:\s*'([^']+)'/g)].map((m) => `guides/${m[1]}`)

const ENGLISH_ONLY = [
  'about', 'contact', 'privacy', 'terms', 'disclaimer', 'methodology', 'guides',
  'es/calculadora-fondos-indexados',
  ...guideSlugs,
]

const url = (l, p) => SITE + (l === 'en' ? (p ? `/${p}` : '/') : p ? `/${l}/${p}` : `/${l}`)
const today = new Date().toISOString().slice(0, 10)

const blocks = []
for (const p of LOCALIZED) {
  const langs = LANGS.filter((l) => indexable(l, p))
  const alts = langs.length > 1
    ? '\n' + [
        ...langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(l, p)}"/>`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${url('en', p)}"/>`,
      ].join('\n')
    : ''
  for (const l of langs) {
    blocks.push(`  <url>\n    <loc>${url(l, p)}</loc>\n    <lastmod>${today}</lastmod>${alts}\n  </url>`)
  }
}
for (const p of ENGLISH_ONLY) {
  blocks.push(`  <url>\n    <loc>${url('en', p)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
}

writeFileSync(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${blocks.join('\n')}\n</urlset>\n`
)
console.log(`[sitemap] ${blocks.length} URLs written`)
