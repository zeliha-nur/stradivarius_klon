<script setup lang="ts">
interface Props {
  src: string
  alt: string
  aspectClass?: string
  objectFit?: 'cover' | 'contain'
}

withDefaults(defineProps<Props>(), {
  aspectClass: 'aspect-[3/4]',
  objectFit: 'cover'
})
</script>

<template>
  <div class="w-full overflow-hidden bg-neutral-100" :class="aspectClass">
    <img
      :src="src"
      :alt="alt"
      loading="lazy"
      class="w-full h-full transition-transform duration-300"
      :class="objectFit === 'cover' ? 'object-cover' : 'object-contain'"
    >
  </div>
</template>