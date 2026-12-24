<script setup lang="ts">
interface Props {
  label?: string
}

withDefaults(defineProps<Props>(), {
  label: undefined
})
</script>

<template>
  <div v-if="label" class="flex items-center gap-3 my-4">
    <span class="flex-1 h-px bg-neutral-200" />
    <span class="text-xs text-neutral-500 uppercase tracking-wider">{{ label }}</span>
    <span class="flex-1 h-px bg-neutral-200" />
  </div>
  <hr v-else class="border-0 border-t border-neutral-200 my-4">
</template>