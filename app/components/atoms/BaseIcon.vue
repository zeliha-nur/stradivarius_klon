<script setup lang="ts">
interface Props {
  name: string
  size?: 'sm' | 'md' | 'lg'
}

withDefaults(defineProps<Props>(), {
  size: 'md'
})
</script>

<template>
  <span
    class="inline-flex items-center justify-center shrink-0 leading-none select-none"
    :class="[
      size === 'sm' && 'w-4 h-4 text-xs',
      size === 'md' && 'w-5 h-5 text-sm',
      size === 'lg' && 'w-6 h-6 text-base'
    ]"
    :aria-label="name"
    role="img"
  >
    <slot>{{ name }}</slot>
  </span>
</template>