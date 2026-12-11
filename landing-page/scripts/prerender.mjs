// Prerenders every page in src/pages.ts into dist/<path>/index.html so crawlers get the full page without running JavaScript.
// Runs after `vite build` and `vite build --ssr src/entry-server.tsx --outDir dist-ssr` (see `npm run build`).
// Set SITE_URL, such as https://nextsci.example, to add the canonical URL, hreflang alternates, and sitemap.xml.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const { render, pages, pathIn, locales } = await import(pathToFileURL('dist-ssr/entry-server.js').href)
const site = process.env.SITE_URL?.replace(/\/+$/, '')

const html = await readFile('dist/index.html', 'utf8')
if (!html.includes('<!--app-html-->') || !html.includes('<!--seo-url-->')) {
  throw new Error('index.html lost its <!--app-html--> or <!--seo-url--> placeholder')
}
const tags = {
  lang: /<html lang="[^"]*">/,
  title: /<title>[^<]*<\/title>/,
  ogTitle: /<meta property="og:title" content="[^"]*" \/>/,
  description: /<meta name="description" content="[^"]*" \/>/,
  ogDescription: /<meta property="og:description" content="[^"]*" \/>/,
}
const lost = Object.keys(tags).filter((k) => !tags[k].test(html))
if (lost.length) throw new Error(`index.html lost its ${lost.join(', ')} tag`)

const attr = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

for (const page of pages) {
  const url = (locale) => `${site}${pathIn(page.id, locale)}`
  const seo = site
    ? [
        `<link rel="canonical" href="${url(page.locale)}" />`,
        `<meta property="og:url" content="${url(page.locale)}" />`,
        ...locales.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l)}" />`),
        `<link rel="alternate" hreflang="x-default" href="${url('en')}" />`,
      ].join('\n    ')
    : ''
  // Function replacements, because a string replacement would expand `$` patterns in the page text.
  const out = html
    .replace(tags.lang, () => `<html lang="${page.locale}">`)
    .replace(tags.title, () => `<title>${attr(page.title)}</title>`)
    .replace(tags.ogTitle, () => `<meta property="og:title" content="${attr(page.title)}" />`)
    .replace(tags.description, () => `<meta name="description" content="${attr(page.description)}" />`)
    .replace(tags.ogDescription, () => `<meta property="og:description" content="${attr(page.description)}" />`)
    .replace('<!--app-html-->', () => render(page))
    .replace('<!--seo-url-->', () => seo)
  await mkdir(`dist${page.path}`, { recursive: true })
  await writeFile(`dist${page.path}index.html`, out)
}

await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`)
if (site) {
  const canonical = [...new Set(pages.map((p) => pathIn(p.id, p.locale)))]
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${canonical.map((path) => `  <url><loc>${site}${path}</loc></url>\n`).join('')}</urlset>\n`,
  )
}
await rm('dist-ssr', { recursive: true, force: true })
console.log(`prerendered ${pages.map((p) => p.path).join(' ')}${site ? ` for ${site}` : ' (no SITE_URL: skipped canonical URL, hreflang, and sitemap)'}`)
