<script setup lang="ts">
export interface HeroSlide {
  id: number
  title: string
  subtitle?: string
  image: string
  ctaLabel?: string
  ctaTo?: string
}

interface Props {
  slides: HeroSlide[]
}

const props = defineProps<Props>()
const currentIndex = ref(0)

const activeSlide = computed(() => props.slides[currentIndex.value] ?? null)

function prev() {
  if (props.slides.length === 0) return
  currentIndex.value = (currentIndex.value - 1 + props.slides.length) % props.slides.length
}

function next() {
  if (props.slides.length === 0) return
  currentIndex.value = (currentIndex.value + 1) % props.slides.length
}
</script>

<template>
  <section v-if="activeSlide" class="relative w-full h-[60vh] min-h-[360px] overflow-hidden bg-neutral-100">
    <img :src="activeSlide.image" :alt="activeSlide.title" class="w-full h-full object-cover">
    <div class="absolute inset-0 bg-black/25 flex flex-col items-center justify-center text-center text-white px-4">
      <h1 class="text-2xl md:text-4xl font-semibold tracking-wide uppercase">{{ activeSlide.title }}</h1>
      <p v-if="activeSlide.subtitle" class="mt-2 text-sm md:text-base max-w-xl">{{ activeSlide.subtitle }}</p>
      <NuxtLink v-if="activeSlide.ctaTo" :to="activeSlide.ctaTo" class="mt-5">
        <BaseButton variant="secondary" size="md">
          {{ activeSlide.ctaLabel || 'Keşfet' }}
        </BaseButton>
      </NuxtLink>
    </div>

    <div v-if="slides.length > 1" class="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
      <BaseButton variant="secondary" size="sm" class="pointer-events-auto" @click="prev">‹</BaseButton>
      <BaseButton variant="secondary" size="sm" class="pointer-events-auto" @click="next">›</BaseButton>
    </div>
  </section>
</template>