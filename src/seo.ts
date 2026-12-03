/**
 * SEO por página: título, descripción, URL canónica, Open Graph y datos estructurados (JSON-LD).
 * Lo usan el prerender (HTML que reciben Google y las redes sociales) y el router en el navegador.
 */
export const SITE_URL = 'https://www.lumify.es'
export const PIM_URL = 'https://pim.lumify.es'

export type PageSeo = {
  title: string
  description: string
  image?: string
  noindex?: boolean
  jsonLd?: Record<string, unknown>[]
}

const LOGO = `${SITE_URL}/lumify-logo.png`

const organization = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Lumify Group SL',
  alternateName: ['Lumify', 'Lumify Tech'],
  url: `${SITE_URL}/`,
  logo: LOGO,
}

const lumifyPim = {
  '@type': 'SoftwareApplication',
  '@id': `${PIM_URL}/#software`,
  name: 'Lumify PIM',
  url: `${PIM_URL}/`,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    'Software PIM en la nube para centralizar, enriquecer y publicar el catálogo de producto en Shopify, WooCommerce, PrestaShop, Google, Meta y Amazon, con control de requisitos europeos.',
  publisher: { '@id': `${SITE_URL}/#organization` },
  offers: { '@type': 'Offer', url: `${PIM_URL}/precios`, priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
}

/** Páginas públicas que se generan como HTML estático (y van al sitemap). */
export const PUBLIC_PAGES: Record<string, PageSeo> = {
  '/': {
    title: 'Lumify Group — Tecnología PIM, logística y servicios para empresas',
    description:
      'Lumify Group SL, empresa familiar con varias líneas de negocio: Lumify Tech (consultoría y software PIM), Lumify Logistics (transporte y montaje), diseño técnico y gestoría.',
    jsonLd: [{ ...organization }, { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: 'Lumify', publisher: { '@id': `${SITE_URL}/#organization` }, inLanguage: 'es' }],
  },
  '/tech': {
    title: 'Lumify Tech — Consultoría PIM y software Lumify PIM para e-commerce',
    description:
      'Consultoría PIM, gobierno del dato de producto y syndication omnicanal. Descubre Lumify PIM, nuestro software PIM en la nube para Shopify, WooCommerce, PrestaShop y marketplaces.',
    image: `${PIM_URL}/opengraph-image`,
    jsonLd: [
      { ...organization },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/tech#service`,
        name: 'Lumify Tech',
        url: `${SITE_URL}/tech`,
        description: 'Consultoría especializada en PIM, gobierno de datos de producto y syndication omnicanal.',
        parentOrganization: { '@id': `${SITE_URL}/#organization` },
        areaServed: 'ES',
        knowsAbout: ['PIM', 'Product Information Management', 'Gobierno de datos de producto', 'Syndication', 'Akeneo', 'Salsify', 'Shopify', 'GS1'],
      },
      lumifyPim,
    ],
  },
  '/logistics': {
    title: 'Lumify Logistics — Transporte de mercancías y montaje para empresas',
    description:
      'Transporte de mercancías y montaje para empresas en Cataluña y la Península. Puntualidad, cuidado y compromiso en cada entrega.',
    jsonLd: [
      { ...organization },
      {
        '@type': 'Service',
        name: 'Lumify Logistics',
        url: `${SITE_URL}/logistics`,
        serviceType: 'Transporte de mercancías y montaje',
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: ['Cataluña', 'España'],
      },
    ],
  },
  '/book': {
    title: 'Reservar una reunión — Lumify',
    description: 'Elige un hueco libre y reserva una reunión con el equipo de Lumify.',
  },
  '/privacy': { title: 'Política de privacidad — Lumify', description: 'Política de privacidad de Lumify Group SL.' },
  '/terms': { title: 'Términos y condiciones — Lumify', description: 'Términos y condiciones de uso de la web de Lumify Group SL.' },
  '/cookies': { title: 'Política de cookies — Lumify', description: 'Política de cookies de Lumify Group SL.' },
}

const PRIVATE_SEO: PageSeo = { title: 'Lumify', description: PUBLIC_PAGES['/'].description, noindex: true }

export function seoFor(path: string): PageSeo {
  const clean = path.replace(/\/+$/, '') || '/'
  return PUBLIC_PAGES[clean] ?? PRIVATE_SEO
}

export function canonicalUrl(path: string) {
  const clean = path.replace(/\/+$/, '') || '/'
  return clean === '/' ? `${SITE_URL}/` : `${SITE_URL}${clean}`
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Etiquetas <head> de una página (para el HTML generado). */
export function renderHeadTags(path: string): string {
  const seo = seoFor(path)
  const url = canonicalUrl(path)
  const image = seo.image ?? LOGO
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    seo.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Lumify" />',
    '<meta property="og:locale" content="es_ES" />',
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ]
  if (seo.jsonLd?.length) {
    const graph = JSON.stringify({ '@context': 'https://schema.org', '@graph': seo.jsonLd }).replace(/</g, '\\u003c')
    tags.push(`<script type="application/ld+json">${graph}</script>`)
  }
  return tags.join('\n    ')
}

/** Actualiza título, descripción y canónica al navegar dentro de la web (navegador). */
export function applyHead(path: string) {
  if (typeof document === 'undefined') return
  const seo = seoFor(path)
  document.title = seo.title
  const set = (selector: string, attr: string, value: string) => {
    const el = document.head.querySelector(selector)
    if (el) el.setAttribute(attr, value)
  }
  set('meta[name="description"]', 'content', seo.description)
  set('meta[property="og:title"]', 'content', seo.title)
  set('meta[property="og:description"]', 'content', seo.description)
  set('meta[property="og:url"]', 'content', canonicalUrl(path))
  set('link[rel="canonical"]', 'href', canonicalUrl(path))
}
