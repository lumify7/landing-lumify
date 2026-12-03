/** Entrada del prerender: genera el HTML de una página pública en Node (ver scripts/prerender.mjs). */
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'
import { createPinia } from 'pinia'
import App from './App.vue'
import { createAppRouter } from './router'
import { PUBLIC_PAGES, renderHeadTags } from './seo'
export { canonicalUrl } from './seo'

export const publicPaths = Object.keys(PUBLIC_PAGES)

export async function render(path: string) {
  const app = createSSRApp(App)
  app.use(createPinia())
  const router = createAppRouter(createMemoryHistory())
  app.use(router)
  await router.push(path)
  await router.isReady()
  const html = await renderToString(app)
  return { html, head: renderHeadTags(path) }
}

/** <head> de la página «vacía» que sirve las rutas privadas (login, admin…): no se indexa. */
export const shellHead = () => renderHeadTags('/app')
