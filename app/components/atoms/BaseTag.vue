<script setup lang="ts">
interface Props {
  active?: boolean
}

withDefaults(defineProps<Props>(), {
  active: false
})
</script>

<template>
  <span
    class="inline-flex items-center px-2.5 py-1 text-xs border transition-colors"
    :class="active ? 'bg-black text-white border-black' : 'bg-white text-neutral-700 border-neutral-300'"
  >
    <slot />
  </span>
</template>