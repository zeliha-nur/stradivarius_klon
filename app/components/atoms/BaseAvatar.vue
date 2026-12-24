<script setup lang="ts">
interface Props {
  src?: string
  alt?: string
  initials?: string
  size?: 'sm' | 'md' | 'lg'
}

withDefaults(defineProps<Props>(), {
  src: undefined,
  alt: 'Kullanıcı',
  initials: '?',
  size: 'md'
})
</script>

<template>
  <div
    class="inline-flex items-center justify-center rounded-full overflow-hidden bg-neutral-200 text-neutral-700 font-medium shrink-0"
    :class="[
      size === 'sm' && 'w-8 h-8 text-xs',
      size === 'md' && 'w-10 h-10 text-sm',
      size === 'lg' && 'w-14 h-14 text-base'
    ]"
  >
    <img v-if="src" :src="src" :alt="alt" class="w-full h-full object-cover">
    <span v-else>{{ initials }}</span>
  </div>
</template>