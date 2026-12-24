<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg'
}

withDefaults(defineProps<Props>(), {
  size: 'md'
})
</script>

<template>
  <span
    class="inline-block animate-spin rounded-full border-2 border-neutral-300 border-t-black"
    :class="[
      size === 'sm' && 'w-4 h-4',
      size === 'md' && 'w-6 h-6',
      size === 'lg' && 'w-9 h-9'
    ]"
    role="status"
    aria-label="Yükleniyor"
  />
</template>