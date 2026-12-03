import { createApp, createSSRApp } from 'vue'
import { createWebHistory } from 'vue-router'
import { createPinia } from 'pinia'
import { createAppRouter } from './router'
import './style.css'
import App from './App.vue'
import { setUnauthorizedHandler } from './api/auth-token'
import { useAuthStore } from './stores/auth'

async function bootstrap() {
  const root = document.getElementById('app')
  // Las páginas públicas llegan ya generadas (prerender): se «hidratan» en lugar de pintarse de cero
  const prerendered = !!root?.hasAttribute('data-prerendered')
  const app = prerendered ? createSSRApp(App) : createApp(App)
  const pinia = createPinia()
  app.use(pinia)
  const router = createAppRouter(createWebHistory(import.meta.env.BASE_URL))

  const authStore = useAuthStore()
  setUnauthorizedHandler(() => {
    authStore.logoutLocal()
    void router.push({ name: 'login' })
  })

  await authStore.hydrateFromStorage()

  app.use(router)
  if (prerendered) await router.isReady()
  app.mount('#app')
}

void bootstrap()
