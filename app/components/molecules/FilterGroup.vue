<script setup lang="ts">
interface Props {
  title: string
  open?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  open: true
})

const isOpen = ref(props.open)
</script>

<template>
  <div class="border-b border-neutral-200 py-3">
    <button
      type="button"
      class="w-full flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-black cursor-pointer"
      @click="isOpen = !isOpen"
    >
      <span>{{ title }}</span>
      <span>{{ isOpen ? '−' : '+' }}</span>
    </button>
    <div v-if="isOpen" class="mt-3 space-y-2">
      <slot />
    </div>
  </div>
</template>