<script setup lang="ts">
import { useI18n } from '../../composables/useI18n'

const { t } = useI18n()

/** Web del producto Lumify PIM (aplicación y web pública con precios). */
const PIM_URL = 'https://pim.lumify.es'

const pimFeatures = [
  { titleKey: 'pr.pim.f1t', descKey: 'pr.pim.f1d' },
  { titleKey: 'pr.pim.f2t', descKey: 'pr.pim.f2d' },
  { titleKey: 'pr.pim.f3t', descKey: 'pr.pim.f3d' },
  { titleKey: 'pr.pim.f4t', descKey: 'pr.pim.f4d' },
]
const expertise = ['pr.e1', 'pr.e2', 'pr.e3', 'pr.e4']
</script>

<template>
  <section id="productos" class="bg-white py-[100px] px-[5%]" aria-labelledby="productos-title">
    <!-- Ancla antigua: mantiene los enlaces a /tech#nosaltres -->
    <span id="nosaltres" class="block relative -top-24" aria-hidden="true"></span>
    <div class="max-w-[1200px] mx-auto">
      <div class="reveal max-w-[760px]">
        <div class="text-xs font-bold tracking-[2px] uppercase text-blue mb-3.5">{{ t('pr.label') }}</div>
        <h2 id="productos-title" class="font-heading section-title text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold text-deep leading-[1.1] tracking-[-0.8px] mb-4">
          {{ t('pr.title') }}
        </h2>
        <p class="section-desc text-base text-text-muted leading-[1.75]">{{ t('pr.desc') }}</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-12">
        <!-- Producto estrella: Lumify PIM -->
        <article
          class="reveal lg:col-span-2 relative overflow-hidden rounded-[24px] p-8 md:p-12 bg-linear-to-br from-deep to-[#0d5a8e] text-white before:content-[''] before:absolute before:top-[-60px] before:right-[-60px] before:w-[240px] before:h-[240px] before:rounded-full before:bg-[rgba(60,157,255,0.2)]"
          aria-labelledby="pim-title"
        >
          <div class="relative z-1 flex flex-wrap items-center gap-2 mb-5">
            <span class="inline-flex items-center gap-2 bg-[rgba(60,157,255,0.25)] text-[#9fd3ff] py-1.5 px-3.5 rounded-full text-[0.78rem] font-semibold tracking-wide">
              ★ {{ t('pr.pim.tag') }}
            </span>
            <span class="text-[0.78rem] text-white/55">{{ t('pr.pim.kind') }}</span>
          </div>
          <h3 id="pim-title" class="relative z-1 font-heading text-[clamp(1.8rem,3.4vw,2.4rem)] font-extrabold leading-[1.1] mb-3">
            Lumify <span class="text-blue">PIM</span>
          </h3>
          <p class="relative z-1 text-[1.05rem] text-white/85 leading-[1.6] font-semibold mb-2">{{ t('pr.pim.claim') }}</p>
          <p class="relative z-1 text-[0.95rem] text-white/65 leading-[1.7] max-w-[640px]">{{ t('pr.pim.desc') }}</p>

          <div class="relative z-1 grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7">
            <div v-for="f in pimFeatures" :key="f.titleKey" class="bg-white/8 border border-white/12 rounded-xl p-4 min-w-0">
              <strong class="block text-[0.9rem] font-bold text-white mb-1">{{ t(f.titleKey) }}</strong>
              <span class="text-[0.8rem] text-white/60 leading-[1.5]">{{ t(f.descKey) }}</span>
            </div>
          </div>

          <div class="relative z-1 flex flex-wrap gap-3 mt-8">
            <a
              :href="`${PIM_URL}/registro`"
              class="min-h-[48px] inline-flex items-center justify-center px-6 rounded-full bg-blue text-white font-semibold no-underline transition hover:-translate-y-px hover:bg-[#2a8cf0]"
            >{{ t('pr.pim.ctaTrial') }}</a>
            <a
              :href="`${PIM_URL}/precios`"
              class="min-h-[48px] inline-flex items-center justify-center px-6 rounded-full border border-white/40 text-white font-semibold no-underline transition hover:border-white"
            >{{ t('pr.pim.ctaPricing') }}</a>
            <a
              :href="PIM_URL"
              class="min-h-[48px] inline-flex items-center px-2 text-[#9fd3ff] font-semibold no-underline hover:text-white"
            >{{ t('pr.pim.ctaMore') }} →</a>
          </div>
        </article>

        <!-- Próximamente: Lumify DAM -->
        <article class="reveal relative overflow-hidden rounded-[24px] p-8 md:p-10 bg-surface border border-gray-light flex flex-col" aria-labelledby="dam-title">
          <span class="self-start inline-flex items-center bg-white border border-gray-light text-text-muted py-1.5 px-3.5 rounded-full text-[0.78rem] font-semibold tracking-wide mb-5">
            {{ t('pr.dam.tag') }}
          </span>
          <h3 id="dam-title" class="font-heading text-[clamp(1.5rem,2.6vw,1.9rem)] font-extrabold text-deep leading-[1.1] mb-3">
            Lumify <span class="text-blue">DAM</span>
          </h3>
          <p class="text-[0.95rem] font-semibold text-deep/80 mb-2">{{ t('pr.dam.claim') }}</p>
          <p class="text-[0.92rem] text-text-muted leading-[1.7] flex-1">{{ t('pr.dam.desc') }}</p>
          <RouterLink
            to="/book"
            class="mt-6 self-start min-h-[44px] inline-flex items-center px-5 rounded-full border border-deep/20 text-deep font-semibold no-underline hover:border-deep"
          >{{ t('pr.dam.cta') }}</RouterLink>
        </article>
      </div>

      <!-- Experiencia del equipo -->
      <div class="reveal mt-12 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 md:gap-12 items-start border-t border-gray-light pt-10">
        <div>
          <h3 class="font-heading text-[1.3rem] font-extrabold text-deep leading-[1.2] mb-2">{{ t('pr.teamTitle') }}</h3>
          <p class="text-[0.92rem] text-text-muted leading-[1.7]">{{ t('pr.teamDesc') }}</p>
        </div>
        <ul class="list-none grid grid-cols-1 sm:grid-cols-2 gap-x-8">
          <li
            v-for="k in expertise"
            :key="k"
            class="flex items-center gap-3 py-3 border-b border-gray-light text-[0.95rem] text-text-muted before:content-[''] before:w-2 before:h-2 before:rounded-full before:bg-blue before:shrink-0"
          >
            {{ t(k) }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
