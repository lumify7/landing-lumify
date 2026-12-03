// Genera el HTML estático de las páginas públicas para buscadores y redes sociales.
// Se ejecuta tras `vite build` (cliente, en dist/) y `vite build --ssr` (en dist-ssr/).
//   dist/index.html, dist/tech.html…  → páginas públicas ya pintadas (el navegador las «hidrata»)
//   dist/app.html                     → página vacía para las rutas privadas (login, admin…), sin indexar
import { readFile, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = `${root}dist/`
const template = await readFile(`${dist}index.html`, 'utf8')
const { render, publicPaths, shellHead, canonicalUrl } = await import(`${root}dist-ssr/entry-server.js`)

const fill = (head, attrs, html) =>
  template.replace('<!--app-head-->', head).replace(' data-app-attrs', attrs).replace('<!--app-html-->', html)

await writeFile(`${dist}app.html`, fill(shellHead(), '', ''))
console.log('prerender: rutas privadas → dist/app.html')

for (const path of publicPaths) {
  const { html, head } = await render(path)
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`
  await writeFile(`${dist}${file}`, fill(head, ' data-prerendered', html))
  console.log(`prerender: ${path} → dist/${file} (${Math.round(html.length / 1024)} KB)`)
}
// Sitemap con todas las páginas públicas (se genera aquí para que no se quede desactualizado)
const PRIORITY = { '/': '1.0', '/tech': '0.9', '/logistics': '0.8', '/book': '0.6' }
const today = new Date().toISOString().slice(0, 10)
const urls = publicPaths.map((path) => `  <url>
    <loc>${canonicalUrl(path)}</loc>
    <lastmod>${today}</lastmod>
    <priority>${PRIORITY[path] ?? '0.3'}</priority>
  </url>`)
await writeFile(`${dist}sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`)
console.log(`prerender: sitemap.xml (${urls.length} páginas)`)

await rm(`${root}dist-ssr`, { recursive: true, force: true })
